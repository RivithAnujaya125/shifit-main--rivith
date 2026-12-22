import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Home } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';

export default function NotFoundPage() {
  usePageMeta({
    title: '404 — Page Not Found | SHIFIT LABS',
    description: 'The page you requested could not be found on SHIFIT LABS.',
    robots: 'noindex, nofollow',
  });

  return (
    <section className="relative min-h-[75vh] flex items-center justify-center px-4 py-24 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[300px] ambient-glow-blue pointer-events-none opacity-25"></div>
      <div className="relative z-10 max-w-lg mx-auto text-center rounded-3xl bg-dark-900/70 border border-white/[0.1] backdrop-blur-xl p-8 sm:p-12 shadow-2xl shadow-black/60">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400 font-heading">
          ERROR 404
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold font-heading text-white mt-3 mb-4 tracking-tight">
          Page Not Found
        </h1>
        <p className="text-sm text-slate-400 leading-relaxed mb-8">
          The page you are looking for does not exist or may have been moved.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-lg shadow-blue-600/25 transition-all"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold text-slate-200 bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] transition-colors"
          >
            <span>Explore Services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
