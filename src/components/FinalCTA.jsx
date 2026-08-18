import React, { useState } from 'react';
import { ArrowRight, MapPin, Sparkles, CheckCircle2 } from 'lucide-react';

export default function FinalCTA() {
  const [pincode, setPincode] = useState('');
  const [checkedArea, setCheckedArea] = useState(false);

  const handleExplore = (e) => {
    e.preventDefault();
    setCheckedArea(true);
    setTimeout(() => {
      const showcase = document.getElementById('showcase');
      if (showcase) {
        showcase.scrollIntoView({ behavior: 'smooth' });
      }
    }, 600);
  };

  return (
    <section className="py-20 sm:py-28 relative border-t border-white/[0.08] overflow-hidden" id="final-cta">
      
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-radial-gradient flex items-center justify-center pointer-events-none -z-10">
        <div className="w-[600px] h-[300px] bg-emerald-500/15 blur-[140px] rounded-full" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main CTA Card Box */}
        <div className="relative rounded-3xl border border-white/[0.14] bg-gradient-to-b from-[#111624] via-[#0c0f1a] to-[#08090d] p-8 sm:p-12 lg:p-16 text-center overflow-hidden shadow-2xl">
          
          {/* Subtle decorative grid inside card */}
          <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            
            {/* Top pill */}
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold tracking-wide">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ready To Experience Local Commerce?</span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.1]">
              Your neighborhood, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-300">
                now at your fingertips.
              </span>
            </h2>

            {/* Supporting Copy */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              Discover local stores and make everyday shopping simpler.
            </p>

            {/* Interactive Neighborhood Explore Input & Button */}
            <form onSubmit={handleExplore} className="pt-3 max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row items-center gap-2 p-1.5 rounded-2xl bg-[#171c2c] border border-white/10 shadow-inner-glow focus-within:border-emerald-500/50 transition-all">
                <div className="relative flex-1 w-full sm:w-auto flex items-center pl-3">
                  <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mr-2" />
                  <input
                    type="text"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="Enter your street or pincode..."
                    className="w-full py-2 bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-sm shadow-md hover:shadow-glow-sm hover:shadow-emerald-500/30 flex items-center justify-center gap-1.5 transition-all duration-200 shrink-0 cursor-pointer active:scale-95"
                >
                  <span>Explore QuickPick</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {checkedArea && (
                <div className="mt-3 text-xs text-emerald-400 flex items-center justify-center gap-1.5 animate-fade-in">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>3 demo stores found within 1.5 km! Scrolling to catalog...</span>
                </div>
              )}
            </form>

            {/* Minimal honest trust row */}
            <div className="pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-400">
              <span>Zero minimum order limits</span>
              <span className="text-white/20">&bull;</span>
              <span>Transparent Shelf Pricing Model</span>
              <span className="text-white/20">&bull;</span>
              <span>Local Store Dispatch Demo</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
