import React from 'react';
import { Compass, ShoppingBag, Truck, Store, Check, Sparkles } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../data/mockData';

export default function HowItWorks() {
  const getStepIcon = (index) => {
    switch(index) {
      case 0: return <Compass className="w-5 h-5 text-emerald-400" />;
      case 1: return <ShoppingBag className="w-5 h-5 text-emerald-400" />;
      case 2: return <Truck className="w-5 h-5 text-emerald-400" />;
      default: return <Sparkles className="w-5 h-5 text-emerald-400" />;
    }
  };

  return (
    <section className="py-20 sm:py-28 relative border-t border-white/[0.08] overflow-hidden" id="how-it-works">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
            <span>Simple 3-Step Process</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            How QuickPick Works
          </h2>

          <p className="text-slate-300 text-base leading-relaxed">
            Direct connection to nearby stores in three straightforward steps. No intermediate warehouses, no multi-hour delays.
          </p>
        </div>

        {/* 3 Step Cards Grid with subtle connector lines */}
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          
          {/* Visual Connector Line for Desktop */}
          <div className="hidden md:block absolute top-1/2 left-[15%] right-[15%] h-[1px] bg-gradient-to-r from-emerald-500/30 via-emerald-500/50 to-emerald-500/30 -translate-y-8 -z-10" />

          {HOW_IT_WORKS_STEPS.map((step, idx) => (
            <div
              key={step.step}
              className="relative p-6 sm:p-7 rounded-2xl border border-white/[0.08] bg-[#0c0f1a]/80 backdrop-blur-xl hover:border-emerald-500/40 hover:bg-[#101422] transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                {/* Top Step Number Badge & Icon */}
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br from-emerald-400/80 to-emerald-600/30 group-hover:from-emerald-400 group-hover:to-teal-300 transition-colors">
                    {step.step}
                  </span>

                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center group-hover:scale-110 group-hover:bg-emerald-500/20 group-hover:shadow-glow-sm group-hover:shadow-emerald-500/20 transition-all duration-300">
                    {getStepIcon(idx)}
                  </div>
                </div>

                {/* Step Title & Pill */}
                <div className="space-y-2 mb-3">
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl font-bold text-white tracking-tight">
                      {step.title}
                    </h3>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/[0.06] text-emerald-400 font-semibold border border-white/[0.06]">
                      {step.pill}
                    </span>
                  </div>
                  
                  <p className="text-sm font-semibold text-slate-200">
                    {step.headline}
                  </p>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Step Mini Preview Widget */}
              <div className="mt-6 pt-4 border-t border-white/[0.06]">
                {idx === 0 && (
                  <div className="flex items-center gap-2 text-xs text-slate-400 bg-black/30 p-2.5 rounded-lg border border-white/[0.04]">
                    <Store className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="truncate">Sharma General (1.2 km) &bull; Fresh Mart (0.8 km)</span>
                  </div>
                )}
                {idx === 1 && (
                  <div className="flex items-center justify-between text-xs text-slate-400 bg-black/30 p-2.5 rounded-lg border border-white/[0.04]">
                    <span>Fresh Apples + Farm Milk</span>
                    <span className="text-emerald-400 font-mono font-bold">₹208</span>
                  </div>
                )}
                {idx === 2 && (
                  <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-500/10 p-2.5 rounded-lg border border-emerald-500/20">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                    <span>Dispatched in 10–20 mins</span>
                  </div>
                )}
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
