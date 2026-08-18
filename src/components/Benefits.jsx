import React from 'react';
import { MapPin, HeartHandshake, Zap, Layers, ArrowUpRight } from 'lucide-react';
import { BENEFITS } from '../data/mockData';

export default function Benefits() {
  const getIcon = (id) => {
    switch (id) {
      case 'discover-local':
        return <MapPin className="w-5 h-5 text-emerald-400" />;
      case 'support-local':
        return <HeartHandshake className="w-5 h-5 text-emerald-400" />;
      case 'simple-shopping':
        return <Zap className="w-5 h-5 text-emerald-400" />;
      case 'one-convenient-exp':
        return <Layers className="w-5 h-5 text-emerald-400" />;
      default:
        return <Zap className="w-5 h-5 text-emerald-400" />;
    }
  };

  return (
    <section className="py-20 sm:py-28 relative border-t border-white/[0.08] overflow-hidden" id="benefits">
      
      {/* Background ambient lighting */}
      <div className="absolute bottom-10 right-1/4 w-[500px] h-[300px] bg-emerald-500/[0.04] blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
            <span>Built For Neighborhoods</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Why Choose QuickPick?
          </h2>

          <p className="text-slate-300 text-base leading-relaxed">
            A thoughtful approach to grocery and essentials shopping that keeps your community connected and orders swift.
          </p>
        </div>

        {/* 4 Premium Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BENEFITS.map((benefit) => (
            <div
              key={benefit.id}
              className="p-6 rounded-2xl border border-white/[0.08] bg-[#0d101b] hover:bg-[#121624] hover:border-emerald-500/30 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                {/* Icon Container & Pill */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center group-hover:scale-105 group-hover:bg-emerald-500/20 transition-all">
                    {getIcon(benefit.id)}
                  </div>
                  <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-white/[0.05] text-slate-400 border border-white/[0.05]">
                    {benefit.highlight}
                  </span>
                </div>

                {/* Card Title */}
                <h3 className="text-lg font-bold text-white mb-2.5 group-hover:text-emerald-300 transition-colors">
                  {benefit.title}
                </h3>

                {/* Card Description */}
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {benefit.description}
                </p>
              </div>

              {/* Bottom Subtle Indicator */}
              <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs text-slate-400 group-hover:text-emerald-400 transition-colors">
                <span className="font-medium">Direct Local Impact</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
