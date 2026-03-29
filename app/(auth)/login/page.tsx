"use client";

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [username, setUsername] = useState('');
  const [age, setAge] = useState('');
  const [income, setIncome] = useState('');
  const [step, setStep] = useState<'profile' | 'email' | 'otp'>('profile');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const router = useRouter();
  const supabase = createClient();

  const handleNextToEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('email');
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${location.origin}/dashboard` }
    });
    setLoading(false);
    if (error) setMessage(error.message);
    else {
      setMessage('Check your email for the verification code!');
      setStep('otp');
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    const { data, error } = await supabase.auth.verifyOtp({
      email,
      token: otp,
      type: 'email'
    });
    
    if (error) {
      setLoading(false);
      setMessage(error.message);
    } else if (data.session) {
      const user = data.session.user;
      
      // Update/Create Profile
      const { error: profileError } = await supabase
        .from('profiles')
        .upsert({
          id: user.id,
          username: username || email.split('@')[0],
          age: parseInt(age) || 25,
          monthly_income: parseInt(income) || 50000,
          last_logged: new Date().toISOString()
        });

      setLoading(false);
      if (profileError) {
        console.error('Profile Update Error:', profileError);
        setMessage('Logged in, but profile update failed. Redirecting...');
      } else {
        setMessage('Success! Redirecting...');
      }
      
      setTimeout(() => router.push('/dashboard'), 1500);
    }
  };

  const signInWithGoogle = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${location.origin}/dashboard` }
    });
    if (error) setMessage(error.message);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background text-text overflow-hidden relative">
      <div className="absolute top-[-50%] left-[-10%] w-[100%] h-[120%] bg-gold/10 blur-[200px] pointer-events-none rounded-full" />
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md p-8 glass-dark rounded-[2.5rem] border border-white/5 shadow-2xl z-10 box-glow relative"
      >
        <Link href="/" className="absolute left-8 top-8 text-muted hover:text-white transition-colors flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest group">
           <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
           Back
        </Link>

        <div className="flex justify-center mb-8">
           <div className="w-16 h-16 rounded-2xl gold-gradient flex items-center justify-center text-3xl font-bold shadow-[0_0_20px_rgba(245,184,61,0.5)] animate-pulse">
              ⚡
           </div>
        </div>
        <h1 className="text-3xl font-bold text-center mb-2 tracking-tight">Access Quest</h1>
        <p className="text-center text-muted mb-8 text-sm max-w-[250px] mx-auto">
          {step === 'profile' ? 'Tell us about yourself to tailor your experience.' : 'Verify your identity to start building your future.'}
        </p>

        {step === 'profile' && (
          <form onSubmit={handleNextToEmail} className="space-y-4">
            <div>
              <input 
                type="text" 
                required
                placeholder="Preferred Username" 
                className="w-full bg-surface2 border border-border rounded-xl px-5 py-3.5 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors text-sm shadow-inner"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
               <input 
                  type="number" 
                  required
                  placeholder="Age" 
                  className="w-full bg-surface2 border border-border rounded-xl px-5 py-3.5 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors text-sm shadow-inner"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
               />
               <input 
                  type="number" 
                  required
                  placeholder="Monthly Income (₹)" 
                  className="w-full bg-surface2 border border-border rounded-xl px-5 py-3.5 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors text-sm shadow-inner"
                  value={income}
                  onChange={(e) => setIncome(e.target.value)}
               />
            </div>
            <button 
              type="submit" 
              className="w-full gold-gradient text-black font-bold py-3.5 rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-transform shadow-[0_0_15px_rgba(245,184,61,0.3)]"
            >
              Next Step →
            </button>
          </form>
        )}

        {step === 'email' && (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div>
              <input 
                type="email" 
                required
                placeholder="Enter your email" 
                className="w-full bg-surface2 border border-border rounded-xl px-5 py-3.5 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors text-sm shadow-inner"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <button 
              type="submit" 
              disabled={loading}
              className="w-full gold-gradient text-black font-bold py-3.5 rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-transform disabled:opacity-70 shadow-[0_0_15px_rgba(245,184,61,0.3)]"
            >
              {loading ? 'Sending code...' : 'Send Verification Code ✉️'}
            </button>
            <button
               type="button"
               onClick={() => setStep('profile')}
               className="w-full text-sm text-muted hover:text-white transition-colors mt-2"
            >
               ← Back to profile
            </button>
          </form>
        )}

        {step === 'otp' && (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div>
              <input 
                type="text" 
                required
                placeholder="Enter 6-digit code" 
                className="w-full bg-surface2 border border-border rounded-xl px-5 py-3.5 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors text-sm shadow-inner text-center tracking-widest text-lg"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
              />
            </div>
            <button 
              type="submit" 
              disabled={loading || otp.length < 6}
              className="w-full gold-gradient text-black font-bold py-3.5 rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-transform disabled:opacity-70 shadow-[0_0_15px_rgba(245,184,61,0.3)]"
            >
              {loading ? 'Verifying...' : 'Verify Code & Login 🔑'}
            </button>
            <button
               type="button"
               onClick={() => {
                 setStep('email');
                 setMessage('');
                 setOtp('');
               }}
               className="w-full text-sm text-muted hover:text-white transition-colors mt-2"
            >
               Go back to send again
            </button>
          </form>
        )}

        {message && <p className="mt-4 text-center text-sm font-semibold text-emerald">{message}</p>}

        {step === 'profile' && (
          <>
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-white/10" />
              </div>
              <div className="relative flex justify-center text-xs uppercase font-bold tracking-widest">
                <span className="bg-surface px-4 text-muted">OR QUICK ACCESS</span>
              </div>
            </div>

            <button 
              onClick={signInWithGoogle}
              className="w-full bg-white text-black font-bold py-3.5 rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 shadow-[0_0_15px_rgba(255,255,255,0.2)] hover:bg-gray-100"
            >
              <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
              Continue with Google
            </button>
          </>
        )}
      </motion.div>
    </div>
  );
}
