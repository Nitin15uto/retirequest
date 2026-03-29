"use client";
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-text flex flex-col overflow-hidden relative selection:bg-gold selection:text-black">
      {/* Background gradients */}
      <div className="absolute top-[-30%] left-[-10%] w-[80%] h-[100%] bg-gold/10 blur-[150px] pointer-events-none rounded-full animate-float" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[80%] bg-purple/10 blur-[150px] pointer-events-none rounded-full" />
      
      {/* Navbar */}
      <nav className="flex items-center justify-between p-6 z-50 glass border-b border-white/5 sticky top-0 backdrop-blur-xl">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl gold-gradient flex items-center justify-center text-black font-bold shadow-[0_0_15px_rgba(245,184,61,0.4)]">
            ⚡
          </div>
          <span className="text-xl font-bold tracking-tighter sm:text-2xl drop-shadow-md">
            RetireQuest
          </span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-sm font-semibold hover:text-gold transition-colors px-4 py-2"
            >
              Login
            </motion.button>
          </Link>
          <Link href="/login">
            <motion.button 
              whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(255,255,255,0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-black px-5 py-2 rounded-full font-bold text-sm transition-transform shadow-[0_0_20px_rgba(255,255,255,0.3)]"
            >
              Start Quest
            </motion.button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center -mt-20 p-6 z-10 text-center space-y-8 relative">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border border-white/10 text-xs font-mono text-emerald uppercase tracking-widest mb-4">
          <span className="w-2 h-2 rounded-full bg-emerald animate-pulse" /> Your Future Self Needs You
        </div>
        
        <h1 className="text-5xl sm:text-7xl font-bold max-w-4xl tracking-tight leading-tight">
          Level up your <br className="hidden sm:block" />
          <span className="bg-clip-text text-transparent gold-gradient animate-pulse-glow">
             Retirement Game
          </span>
        </h1>
        
        <p className="text-muted text-lg sm:text-xl max-w-2xl font-light">
          Gen Z's gamified AI financial coach. Complete quests, track savings, build wealth, and literally watch your future self thrive. 
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 pt-8">
          <Link href="/login">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="gold-gradient text-black px-8 py-4 rounded-full font-bold text-lg shadow-[0_0_30px_rgba(245,184,61,0.5)] flex items-center justify-center gap-2"
            >
              Start Your Journey 🚀
            </motion.button>
          </Link>
          <Link href="#demo">
            <motion.button 
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.15)" }}
              whileTap={{ scale: 0.95 }}
              className="glass px-8 py-4 rounded-full font-bold text-lg transition-colors flex items-center justify-center"
            >
              View Live Demo
            </motion.button>
          </Link>
        </div>

        {/* Floating elements representing features */}
        <div id="demo" className="w-full max-w-5xl mt-24 relative hidden md:block">
           <div className="relative aspect-video w-full rounded-3xl border border-white/10 overflow-hidden shadow-2xl shadow-black/80 flex items-center justify-center bg-black/60">
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
              <img src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=2000&auto=format&fit=crop" alt="Dashboard Preview" className="absolute inset-0 w-full h-full object-cover opacity-30" />
              
              <div className="z-20 text-center mt-[-40px]">
                 <div className="text-6xl mb-4">🤖⚡</div>
                 <h3 className="text-2xl font-bold bg-clip-text text-transparent gold-gradient">Meet RetireBot</h3>
                 <p className="max-w-md mx-auto text-muted mt-2">The AI companion that turns complex finance algorithms into simple, actionable quests.</p>
              </div>
           </div>
           
           {/* Floating achievement badges */}
           <div className="absolute -left-12 top-1/4 bg-surface border border-emerald/50 p-4 rounded-2xl shadow-xl shadow-emerald/20 flex items-center gap-3 animate-float hover:scale-110 transition-transform cursor-pointer">
              <div className="text-2xl">🌱</div>
              <div>
                 <p className="text-xs text-muted uppercase tracking-wider font-bold">First SIP</p>
                 <p className="text-gold font-mono font-bold">+150 XP</p>
              </div>
           </div>

           <div className="absolute -right-8 bottom-1/4 bg-surface border border-sky/50 p-4 rounded-2xl shadow-xl shadow-sky/20 flex items-center gap-3 animate-float hover:scale-110 transition-transform cursor-pointer [animation-delay:1s]">
              <div className="text-2xl">🧾</div>
              <div>
                 <p className="text-xs text-muted uppercase tracking-wider font-bold">Tax Saver</p>
                 <p className="text-gold font-mono font-bold">+200 XP</p>
              </div>
           </div>
        </div>

      </main>
    </div>
  );
}
