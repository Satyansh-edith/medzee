'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Search, Mic, Heart, Bell, Stethoscope, Pill, ArrowRight, Star, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

// Dynamically import the heavy 3D scene — avoids SSR issues with WebGL
const MedScene = dynamic(() => import('@/components/3d/MedScene').then(m => m.MedScene), {
  ssr: false,
  loading: () => null,
});

// ─── Static data ──────────────────────────────────────────────────────────────
const stats = [
  { label: 'Medicines', value: '20,000+' },
  { label: 'Specialists', value: '500+' },
  { label: 'Happy Users', value: '50,000+' },
];

const features = [
  { title: 'Symptom Checker', desc: 'AI-driven analysis to understand your health better.', icon: Heart, href: '/symptoms' },
  { title: 'Doctor Discovery', desc: 'Find the best specialists near your location.', icon: Stethoscope, href: '/symptoms' },
  { title: 'Medicine Compare', desc: 'Save money with comprehensive generic alternatives.', icon: Pill, href: '/medicines' },
  { title: 'Health Alerts', desc: 'Real-time environmental hazard warnings.', icon: Bell, href: '/alerts' },
];

const steps = [
  'Describe your symptoms or search for medicines.',
  'Our AI analyzes millions of data points instantly.',
  'Get accurate recommendations & book appointments.',
];

const testimonials = [
  { text: "Medezee helped me find a cheaper alternative for my daily meds. Saved me hundreds!", author: "Sarah J." },
  { text: "The symptom checker is incredibly accurate. It recommended the exact specialist I needed.", author: "Michael T." },
  { text: "I love the real-time AQI alerts. Great for managing my asthma.", author: "Emily R." },
];

// ─── Loading Overlay ──────────────────────────────────────────────────────────
function LoadingOverlay({ done }: { done: boolean }) {
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center"
          style={{ background: '#0a0a0f' }}
        >
          {/* Logo pulse */}
          <motion.div
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="text-5xl font-extrabold tracking-tight flex items-center gap-2"
            style={{ fontFamily: 'var(--font-inter, Inter, sans-serif)' }}
          >
            <span
              className="inline-block w-8 h-8 rounded-sm"
              style={{ background: '#22c55e', maskImage: 'url(\'data:image/svg+xml;utf8,<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/></svg>\')', WebkitMaskImage: 'url(\'data:image/svg+xml;utf8,<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/></svg>\')', maskSize: 'contain', WebkitMaskSize: 'contain', maskRepeat: 'no-repeat', WebkitMaskRepeat: 'no-repeat' }}
            />
            Mede<span style={{ color: '#22c55e' }}>zee</span>
          </motion.div>

          {/* Progress bar */}
          <LoadingBar />

          <p className="text-xs uppercase tracking-[4px] mt-6 text-slate-500">Next-Generation Healthcare Technology</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function LoadingBar() {
  const [w, setW] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setW(v => {
      const next = v + Math.random() * 18;
      if (next >= 100) { clearInterval(id); return 100; }
      return next;
    }), 100);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="w-72 h-0.5 bg-white/10 rounded-full overflow-hidden mt-8 relative">
      <motion.div
        className="h-full rounded-full"
        style={{ background: '#22c55e', boxShadow: '0 0 12px #22c55e', width: `${Math.min(w, 100)}%` }}
        transition={{ duration: 0.15 }}
      />
    </div>
  );
}

// ─── Hero Section with full-screen 3D Canvas ──────────────────────────────────
function HeroSection() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ height: '100vh', minHeight: 640, marginTop: -80 }}
    >
      {/* 3D Canvas — fills the whole hero */}
      <div className="absolute inset-0 z-0">
        <MedScene className="w-full h-full" />
      </div>

      {/* Gradient vignette so text is legible */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 60% at 50% 50%, transparent 0%, rgba(10,10,15,0.55) 80%, rgba(10,10,15,0.95) 100%)',
        }}
      />

      {/* Text overlay */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="max-w-4xl"
        >
          {/* Badge */}
          <div className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-8 border"
            style={{ background: 'rgba(34,197,94,0.12)', borderColor: 'rgba(34,197,94,0.35)', color: '#22c55e', boxShadow: '0 0 20px rgba(34,197,94,0.25)' }}>
            Intelligent Healthcare Platform
          </div>

          <h1
            className="font-extrabold leading-tight mb-6"
            style={{ fontSize: 'clamp(2.8rem, 7vw, 5.5rem)', letterSpacing: '-2px', fontFamily: 'var(--font-poppins, Poppins, Inter, sans-serif)' }}
          >
            Your Health,{' '}
            <span
              className="block mt-1"
              style={{ color: '#22c55e', textShadow: '0 0 30px rgba(34,197,94,0.55)' }}
            >
              Simplified
            </span>
            <span className="text-white/70 text-[0.65em]">&amp; Affordable</span>
          </h1>

          <p
            className="mb-10 max-w-2xl mx-auto"
            style={{ color: '#94a3b8', fontSize: '1.125rem', lineHeight: 1.75 }}
          >
            Experience next-generation healthcare with AI symptom analysis, transparent medicine pricing, and real-time environmental alerts.
          </p>

          {/* Search bar */}
          <form
            className="flex items-center w-full max-w-2xl mx-auto rounded-2xl p-2"
            style={{ background: 'rgba(255,255,255,0.07)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.12)' }}
            onSubmit={(e) => { e.preventDefault(); }}
          >
            <Input
              icon={<Search />}
              placeholder="Search symptoms, doctors, or medicines..."
              className="bg-transparent border-none text-lg h-14 ring-0 shadow-none focus-visible:ring-0"
            />
            <button type="button" className="px-4 text-slate-400 hover:text-emerald-400 transition-colors">
              <Mic size={22} />
            </button>
            <Link href="/symptoms">
              <Button size="lg" className="px-8 rounded-xl hidden md:flex ml-1" style={{ background: 'linear-gradient(135deg, #22c55e, #15803d)', boxShadow: '0 0 20px rgba(34,197,94,0.3)' }}>
                Analyze
              </Button>
            </Link>
          </form>

          {/* Tagline */}
          <p className="mt-4 text-xs tracking-[3px] uppercase" style={{ color: '#84f0c9', letterSpacing: 3 }}>
            Next-Generation Healthcare Technology
          </p>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="text-xs tracking-widest uppercase text-slate-500">Explore</span>
        <ChevronDown size={20} className="text-slate-500" />
      </motion.div>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Home() {
  const [loaded, setLoaded] = useState(false);

  // Dismiss loader after a short delay (scene is async)
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 2200);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <LoadingOverlay done={loaded} />

      <div className="flex flex-col min-h-screen">

        {/* ── HERO ─────────────────────────────────────────── */}
        <HeroSection />

        {/* ── STATS ─────────────────────────────────────────── */}
        <section className="py-14 relative z-10">
          <div
            className="mx-4 md:mx-auto max-w-5xl rounded-3xl px-6 md:px-0"
            style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.08)' }}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-0 divide-y md:divide-y-0 md:divide-x divide-white/10 text-center py-10">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                  className="px-8 py-4 md:py-0"
                >
                  <div className="text-5xl font-bold font-heading" style={{ color: '#fff' }}>{stat.value}</div>
                  <div className="font-semibold mt-2 tracking-widest uppercase text-sm" style={{ color: '#22c55e' }}>{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FEATURES ─────────────────────────────────────── */}
        <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto z-10 relative">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4">Core <span style={{ color: '#22c55e' }}>Features</span></h2>
            <p className="text-slate-500 max-w-2xl mx-auto">Everything you need to manage your health in one intelligent ecosystem.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="group h-full bg-white/5 border-white/10 hover:border-emerald-500/30 transition-colors p-8">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300"
                    style={{ background: 'linear-gradient(135deg, #22c55e, #1e3a8a)', boxShadow: '0 8px 20px rgba(34,197,94,0.25)' }}
                  >
                    <feature.icon className="text-white" size={32} />
                  </div>
                  <h3 className="text-2xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-slate-500 mb-6">{feature.desc}</p>
                  <Link href={feature.href}>
                    <Button variant="ghost" className="p-0 text-emerald-400 hover:bg-transparent hover:text-emerald-300 font-semibold">
                      Learn more <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform inline" />
                    </Button>
                  </Link>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── HOW IT WORKS ────────────────────────────────── */}
        <section className="py-24 relative overflow-hidden z-10">
          <div className="absolute inset-0 -skew-y-3 transform origin-top-left -z-10" style={{ background: '#1e3a8a', opacity: 0.93 }} />
          <div className="container mx-auto px-6 md:px-12 relative z-10 py-12">
            <h2 className="text-3xl md:text-5xl font-bold font-heading mb-16 text-center">How It <span style={{ color: '#22c55e' }}>Works</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {steps.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="flex flex-col items-center text-center relative"
                >
                  <div className="w-20 h-20 rounded-full border border-white/30 flex items-center justify-center text-3xl font-bold font-heading mb-6 shadow-xl" style={{ background: 'rgba(255,255,255,0.08)' }}>
                    {i + 1}
                  </div>
                  {i < steps.length - 1 && (
                    <div className="hidden md:block absolute top-10 left-1/2 w-full h-px -z-10" style={{ background: 'linear-gradient(to right, rgba(255,255,255,0.2), transparent)' }} />
                  )}
                  <p className="text-lg text-white/90 leading-relaxed font-medium">{step}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── TESTIMONIALS ─────────────────────────────────── */}
        <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto z-10 relative">
          <h2 className="text-3xl md:text-5xl font-bold font-heading mb-16 text-center">User <span style={{ color: '#22c55e' }}>Stories</span></h2>
          <div className="flex flex-wrap md:flex-nowrap gap-6 justify-center">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="w-full md:w-1/3"
              >
                <Card className="h-full bg-white/5 border-white/10 p-8 shadow-2xl relative hover:border-emerald-500/20 transition-colors">
                  <div className="flex text-amber-400 mb-6">
                    {Array.from({ length: 5 }).map((_, k) => <Star key={k} fill="currentColor" size={18} />)}
                  </div>
                  <p className="text-lg italic text-slate-400 font-serif mb-6">&ldquo;{t.text}&rdquo;</p>
                  <div className="font-semibold" style={{ color: '#22c55e' }}>{t.author}</div>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── CTA ──────────────────────────────────────────── */}
        <section className="py-24 px-6 md:px-12 z-10 relative">
          <div
            className="max-w-5xl mx-auto rounded-[3rem] p-12 md:p-20 text-white text-center shadow-2xl relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, rgba(34,197,94,0.85) 0%, rgba(30,58,138,0.9) 100%)' }}
          >
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 bg-white/10" />
            <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 bg-white/10" />

            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6 relative z-10">Ready to take control of your health?</h2>
            <p className="text-xl mb-10 text-white/80 max-w-2xl mx-auto relative z-10">
              Join thousands of users already benefiting from precise medical insights and lower medication costs.
            </p>
            <div className="flex flex-wrap gap-4 justify-center relative z-10">
              <Link href="/symptoms">
                <Button size="lg" className="bg-white text-emerald-600 hover:bg-white/90 font-bold shadow-xl">Get Started Now</Button>
              </Link>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">Read Documentation</Button>
            </div>
          </div>
        </section>

      </div>
    </>
  );
}
