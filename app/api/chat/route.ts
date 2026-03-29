import { groq } from '@/lib/groq/client';
import { buildSystemPrompt } from '@/lib/groq/systemPrompt';
import { createServerClient } from '@/lib/supabase/server';
import { tools } from '@/lib/groq/tools';
import { handleToolCall } from '@/lib/groq/toolHandlers';

export async function POST(req: Request) {
  try {
    const { messages, userProfile } = await req.json();
    
    const groqKey = process.env.GROQ_API_KEY;
    const isMockMode = !groqKey || groqKey.includes('replace_this');

    const supabase = createServerClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    // Auth check (disabled for Mock Mode in hackathon)
    if (!user && !isMockMode) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    // ML Search (Integrated into System Prompt for performance)
    const mlContext = ""; 

    const encoder = new TextEncoder();

    if (isMockMode) {
      const mockText = "Yo! I'm RetireBot. I'm currently in Demo Mode because a Groq API Key hasn't been provided yet. Add one to .env.local for full AI power! 🚀";
      
      const readableStream = new ReadableStream({
        async start(controller) {
          const parts = mockText.split(' ');
          for (const part of parts) {
            controller.enqueue(encoder.encode(part + ' '));
            await new Promise(r => setTimeout(r, 40));
          }
          
          const xpData = { xp_award: 10, reason: 'Chat interaction', badge: '💬 Chatter', bonus: false };
          
          if (user) {
             await supabase.from('chat_history').insert({
                user_id: user.id, role: 'assistant', content: mockText, xp_awarded: 10
             });
             await supabase.rpc('award_xp', { uid: user.id, amount: 10 });
          }

          controller.enqueue(encoder.encode(`\n__XP__${JSON.stringify(xpData)}__XP__`));
          controller.close();
        }
      });
      return new Response(readableStream);
    }

    // Real Groq Agentic Mode
    const systemPrompt = buildSystemPrompt(userProfile);
    const chatMessages: any[] = [{ role: 'system', content: systemPrompt }, ...messages.slice(-10)];

    const completion = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: chatMessages,
      tools: tools as any,
      tool_choice: 'auto',
    });

    const responseMessage = completion.choices[0].message;

    if (responseMessage.tool_calls) {
      chatMessages.push(responseMessage);
      for (const toolCall of responseMessage.tool_calls) {
        const functionName = toolCall.function.name;
        const functionArgs = JSON.parse(toolCall.function.arguments);
        const functionResponse = await handleToolCall(functionName, functionArgs);
        chatMessages.push({
          tool_call_id: toolCall.id,
          role: 'tool',
          name: functionName,
          content: functionResponse,
        });
      }

      const stream = await groq.chat.completions.create({
        model: 'llama-3.3-70b-versatile',
        messages: chatMessages,
        stream: true,
      });

      const readableStream = new ReadableStream({
        async start(controller) {
          let fullText = '';
          for await (const chunk of stream) {
            const text = chunk.choices[0]?.delta?.content || '';
            fullText += text;
            controller.enqueue(encoder.encode(text));
          }

          if (user) {
            await supabase.from('chat_history').insert({
              user_id: user.id, role: 'assistant', content: fullText.replace(/<xp_data>.*<\/xp_data>/g, ''), xp_awarded: 20
            });
            await supabase.rpc('award_xp', { uid: user.id, amount: 20 });
          }
          
          controller.enqueue(encoder.encode(`\n__XP__${JSON.stringify({ xp_award: 20, reason: 'AI Financial Analysis', badge: '🧠 Analyst', bonus: true })}__XP__`));
          controller.close();
        }
      });
      return new Response(readableStream);
    }

    // Standard stream if no tool calls
    const stream = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [{ role: 'system', content: systemPrompt }, ...messages.slice(-10)],
      stream: true,
    });

    const readableStream = new ReadableStream({
      async start(controller) {
        let fullText = '';
        for await (const chunk of stream) {
          const text = chunk.choices[0]?.delta?.content || '';
          fullText += text;
          controller.enqueue(encoder.encode(text));
        }

        if (user) {
           await supabase.from('chat_history').insert({
              user_id: user.id, role: 'assistant', content: fullText.replace(/<xp_data>.*<\/xp_data>/g, ''), xp_awarded: 15
           });
           await supabase.rpc('award_xp', { uid: user.id, amount: 15 });
        }
        
        controller.enqueue(encoder.encode(`\n__XP__${JSON.stringify({ xp_award: 15, reason: 'AI Chat', badge: '🤖 AI', bonus: false })}__XP__`));
        controller.close();
      }
    });

    return new Response(readableStream);

  } catch (err) {
    console.error('Fatal API error:', err);
    return Response.json({ error: 'Internal Error' }, { status: 500 });
  }
}
