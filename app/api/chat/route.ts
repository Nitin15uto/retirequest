import { groq } from '@/lib/groq/client';
import { buildSystemPrompt } from '@/lib/groq/systemPrompt';
import { createServerClient } from '@/lib/supabase/server';

export async function POST(req: Request) {
  try {
    const { messages, userProfile } = await req.json();
    
    const supabase = createServerClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    // Retrieve ML-trained context with a timeout to prevent hanging
    let mlContext = '';
    try {
      console.log('[CHAT_API] Input:', messages[messages.length - 1].content);
      
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000); // 5s timeout

      const mlResponse = await fetch('http://127.0.0.1:8000/find_context', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: messages[messages.length - 1].content }),
        signal: controller.signal
      });
      
      clearTimeout(timeoutId);
      
      if (mlResponse.ok) {
        const mlData = await mlResponse.json();
        if (mlData.context) {
          mlContext = `\n[Trained ML Knowledge Base Context]: ${mlData.context}`;
        }
      }
      console.log('[CHAT_API] ML Context:', mlContext ? "Found ✅" : "Not Found ❌");
    } catch (err) {
      console.error('ML Service Error (Safe to ignore if ML service is down):', err);
    }

    if (!process.env.GROQ_API_KEY) {
      console.error('[CHAT_API] GROQ_API_KEY is missing!');
      return Response.json({ error: 'Groq API Key missing' }, { status: 500 });
    }

    // Build conversation with system prompt
    const systemPrompt = buildSystemPrompt(userProfile) + 
      (mlContext ? `\n\n### IMPORTANT: USE THE FOLLOWING TRAINED DATA TO ANSWER THE USER'S QUESTION:\n${mlContext}` : "");
    
    // Keep last 10 messages for context window efficiency
    const recentMessages = messages.slice(-10);

    // Stream response from Groq
    let stream;
    try {
      stream = await groq.chat.completions.create({
        model: 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: systemPrompt },
          ...recentMessages
        ],
        max_tokens: 800,
        temperature: 0.7,
        stream: true,
      });
    } catch (groqErr: any) {
      console.error('Groq API Error:', groqErr);
      return Response.json({ error: 'Groq API is currently unavailable. Please try again later.' }, { status: 503 });
    }

    // Stream to client + extract XP data
    const encoder = new TextEncoder();
    let fullResponse = '';

    const readableStream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            const text = chunk.choices[0]?.delta?.content || '';
            fullResponse += text;
            controller.enqueue(encoder.encode(text));
          }

          // Extract XP data from response
          const xpMatch = fullResponse.match(
            /<xp_data>([\s\S]*?)<\/xp_data>/
          );
          let xpData = { xp_award: 10, reason: 'Chat interaction', 
                        badge: '💬 Chatter', bonus: false };
          if (xpMatch) {
            try { xpData = JSON.parse(xpMatch[1]); } catch {}
          }

          // Save chat to Supabase (Background)
          // We don't strictly await these if we want immediate closure, but usually it's better to await them before closure.
          await Promise.all([
             supabase.from('chat_history').insert([
              { user_id: user.id, role: 'user', content: recentMessages.at(-1)?.content },
              { user_id: user.id, role: 'assistant', content: fullResponse.replace(/<xp_data>[\s\S]*?<\/xp_data>/g, '').trim(), xp_awarded: xpData.xp_award }
            ]),
            supabase.rpc('award_xp', { uid: user.id, amount: xpData.xp_award }),
            supabase.from('chat_xp_events').insert({
              user_id: user.id,
              event_type: xpData.reason,
              xp_awarded: xpData.xp_award,
              message_snippet: recentMessages.at(-1)?.content?.slice(0, 50)
            }),
            supabase.rpc('increment_chat_count', { uid: user.id })
          ]);

          // Signal XP data to frontend
          controller.enqueue(
            encoder.encode(`\n__XP__${JSON.stringify(xpData)}__XP__`)
          );
        } catch (streamErr) {
          console.error('Streaming Error:', streamErr);
        } finally {
          controller.close();
        }
      }
    });

    return new Response(readableStream, {
      headers: { 
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive'
      }
    });
  } catch (globalErr) {
    console.error('Fatal API Error:', globalErr);
    return Response.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

