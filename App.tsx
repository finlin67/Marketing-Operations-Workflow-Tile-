
import React from 'react';
import MarketingOperationsTile from './components/MarketingOperationsTile';
import { Network, Code, BarChart3, Shield, Sparkles } from 'lucide-react';

export default function App() {
  return (
    <div className="dark font-display">
      <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark group/design-root overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          {/* Top Navigation Bar */}
          <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-slate-800 px-10 py-3 bg-background-light dark:bg-background-dark">
            <div className="flex items-center gap-4 text-slate-900 dark:text-white">
              <div className="size-6 text-primary flex items-center justify-center">
                <Network />
              </div>
              <h2 className="text-slate-900 dark:text-white text-xl font-bold leading-tight tracking-tight">OpsFlow</h2>
            </div>
            <div className="flex flex-1 justify-end gap-8">
              <div className="hidden md:flex items-center gap-9">
                <a className="text-slate-600 dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors" href="#">Platform</a>
                <a className="text-slate-600 dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors" href="#">Solutions</a>
                <a className="text-slate-600 dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors" href="#">Resources</a>
                <a className="text-slate-600 dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors" href="#">Pricing</a>
              </div>
              <div className="flex gap-3">
                <button className="flex min-w-[84px] cursor-pointer items-center justify-center rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold">
                  Get Started
                </button>
                <button className="flex min-w-[84px] cursor-pointer items-center justify-center rounded-lg h-10 px-4 bg-slate-200 dark:bg-[#282f39] text-slate-900 dark:text-white text-sm font-bold">
                  Log In
                </button>
              </div>
            </div>
          </header>
          <main className="flex flex-1 justify-center py-10 px-4 md:px-20">
            <div className="layout-content-container flex flex-col lg:flex-row max-w-[1200px] flex-1 gap-12 items-center">
              {/* Hero Text Section */}
              <div className="flex flex-col gap-8 flex-1">
                <div className="flex flex-col gap-4 text-left">
                  <span className="text-primary font-bold tracking-widest text-xs uppercase">Precision Marketing Infrastructure</span>
                  <h1 className="text-slate-900 dark:text-white text-5xl md:text-6xl font-black leading-tight tracking-tight">
                    Scale Operations with Technical Precision
                  </h1>
                  <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed max-w-xl">
                    The command center for data governance, process optimization, and seamless tech stack integration. Engineered for marketing technologists.
                  </p>
                </div>
                <div className="flex flex-wrap gap-4">
                  <button className="flex min-w-[160px] cursor-pointer items-center justify-center rounded-lg h-14 px-8 bg-primary text-white text-base font-bold shadow-lg shadow-primary/20">
                    Start Free Trial
                  </button>
                  <button className="flex min-w-[160px] cursor-pointer items-center justify-center rounded-lg h-14 px-8 bg-slate-200 dark:bg-[#282f39] text-slate-900 dark:text-white text-base font-bold border border-slate-300 dark:border-slate-700">
                    Book Architecture Call
                  </button>
                </div>
                {/* Quick Stats Component */}
                <div className="flex gap-6 mt-4">
                  <div className="flex flex-col">
                    <span className="text-2xl font-bold text-slate-900 dark:text-white">99.9%</span>
                    <span className="text-xs text-slate-500 uppercase tracking-tighter">Data Integrity</span>
                  </div>
                  <div className="w-px h-10 bg-slate-300 dark:bg-slate-700"></div>
                  <div className="flex flex-col">
                    <span className="text-2xl font-bold text-slate-900 dark:text-white">4.2x</span>
                    <span className="text-xs text-slate-500 uppercase tracking-tighter">Velocity</span>
                  </div>
                </div>
              </div>
              
              {/* Hero Visualization Container (600x600) - REPLACED */}
              <MarketingOperationsTile />

            </div>
          </main>
          {/* Image Grid Section */}
          <section className="max-w-[1200px] mx-auto w-full px-4 md:px-20 py-16">
            <h2 className="text-slate-900 dark:text-white text-2xl font-bold mb-8">Integrated Ecosystem</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="bg-slate-100 dark:bg-slate-800/50 p-6 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col gap-4">
                <Code className="text-primary text-3xl"/>
                <h3 className="text-slate-900 dark:text-white font-bold">REST Connectors</h3>
                <p className="text-slate-500 text-sm">Pre-built integrations for over 500+ marketing tools.</p>
              </div>
              <div className="bg-slate-100 dark:bg-slate-800/50 p-6 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col gap-4">
                <BarChart3 className="text-primary text-3xl" />
                <h3 className="text-slate-900 dark:text-white font-bold">Data Modeling</h3>
                <p className="text-slate-500 text-sm">Normalized data structures for unified reporting.</p>
              </div>
              <div className="bg-slate-100 dark:bg-slate-800/50 p-6 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col gap-4">
                <Shield className="text-primary text-3xl" />
                <h3 className="text-slate-900 dark:text-white font-bold">Governance</h3>
                <p className="text-slate-500 text-sm">Enterprise-grade security and field-level permissions.</p>
              </div>
              <div className="bg-slate-100 dark:bg-slate-800/50 p-6 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col gap-4">
                <Sparkles className="text-primary text-3xl" />
                <h3 className="text-slate-900 dark:text-white font-bold">Cleanse Logic</h3>
                <p className="text-slate-500 text-sm">Automated deduplication and lead enrichment rules.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
