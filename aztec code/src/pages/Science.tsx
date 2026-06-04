import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Link } from "react-router-dom";
import { ArrowRight, Activity, Dumbbell, Brain, Hourglass, Flame, Heart } from "lucide-react";

const categories = [
  { id: 'recovery', name: 'Recovery', count: 6, desc: 'Accelerate tissue repair and reduce systemic inflammation.', icon: 'https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69ee02ff05d4199001b03286.png' },
  { id: 'performance', name: 'Performance', count: 5, desc: 'Enhance endurance, strength, and physical output.', icon: 'https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69edfc1b9fe87a999417a580.png' },
  { id: 'cognitive', name: 'Cognitive', count: 4, desc: 'Optimize neuroplasticity and mental acuity.', icon: 'https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69edfc3fb0e5e2bb7fdbb17c.png' },
  { id: 'anti-aging', name: 'Anti-Aging', count: 4, desc: 'Cellular rejuvenation and longevity support.', icon: 'https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69edfc4205d4199001af398b.png' },
  { id: 'fat-burning', name: 'Fat Burning', count: 3, desc: 'Metabolic optimization and lipolysis.', icon: 'https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69edfc370d66f2a6654af1c2.png' },
  { id: 'vitality', name: 'Vitality', count: 2, desc: 'Hormonal balance and overall wellbeing.', icon: 'https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69edfc37717d5dd4e11516b5.png' },
];

export default function Science() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="min-h-screen pt-[68px]">
        {/* PAGE HERO */}
        <div className="relative overflow-hidden border-b border-border bg-gradient-to-br from-[#0D0A00] to-background px-5 pb-20 pt-[140px] text-center md:px-12">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_70%_at_50%_110%,hsla(var(--gold)/0.07)_0%,transparent_60%)]" />
          <div className="absolute inset-0 opacity-[0.03] bg-[repeating-linear-gradient(0deg,hsl(var(--gold))_0,hsl(var(--gold))_1px,transparent_1px,transparent_32px),repeating-linear-gradient(90deg,hsl(var(--gold))_0,hsl(var(--gold))_1px,transparent_1px,transparent_32px)]" />
          
          <div className="relative z-10 mx-auto max-w-[680px]">
            <div className="mb-4 inline-flex items-center justify-center gap-2.5 text-[10px] font-bold uppercase tracking-[3.5px] text-gold before:h-px before:w-5 before:bg-gold/60 after:h-px after:w-5 after:bg-gold/60">
              The Science
            </div>
            <h1 className="mb-3.5 font-display text-[clamp(30px,4vw,50px)] font-black leading-[1.1] text-foreground">
              Ancient <span className="text-gold">Wisdom.</span> Modern <span className="text-gold">Proof.</span>
            </h1>
            <p className="text-[15px] font-light leading-[1.85] text-muted-foreground">
              Our entire range is built on peer-reviewed research, validated by independent laboratories, and synthesised to pharmaceutical standards.
            </p>
          </div>
        </div>

        {/* PROCESS STEPS */}
        <section className="mx-auto max-w-[1160px] px-5 py-20 md:px-12">
          <div>
            <div className="mb-4 inline-flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[3.5px] text-gold before:h-px before:w-5 before:bg-gold/60 after:h-px after:w-5 after:bg-gold/60">
              How It Works
            </div>
            <h2 className="font-display text-[clamp(28px,3.5vw,44px)] font-extrabold leading-[1.1] tracking-[-0.3px] text-foreground">
              From Synthesis to <span className="text-gold">Results</span>
            </h2>
          </div>
          
          <div className="relative mt-11 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="hidden lg:block absolute left-[10%] right-[10%] top-[27px] h-px z-0 bg-gradient-to-r from-transparent via-gold-line to-transparent" />
            
            <div className="relative z-10 text-center">
              <div className="mx-auto mb-4.5 flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl bg-secondary shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
                <img src="https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69ee07b7717d5dd4e116c2c2.png" alt="GMP Synthesis" className="h-full w-full object-cover" />
              </div>
              <h3 className="mb-2 font-display text-[15px] font-bold text-foreground">GMP Synthesis</h3>
              <p className="text-[12px] font-light leading-[1.7] text-muted-foreground">Peptides synthesised in certified facilities using solid-phase peptide synthesis (SPPS) under strict environmental controls.</p>
            </div>
            
            <div className="relative z-10 text-center">
              <div className="mx-auto mb-4.5 flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl bg-secondary shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
                <img src="https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69edfc1b717d5dd4e1151280.png" alt="HPLC Verification" className="h-full w-full object-cover" />
              </div>
              <h3 className="mb-2 font-display text-[15px] font-bold text-foreground">HPLC Verification</h3>
              <p className="text-[12px] font-light leading-[1.7] text-muted-foreground">Every batch undergoes High-Performance Liquid Chromatography analysis to confirm purity, sequence, and molecular integrity.</p>
            </div>
            
            <div className="relative z-10 text-center">
              <div className="mx-auto mb-4.5 flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl bg-secondary shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
                <img src="https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69ee07c3b0e5e2bb7fdd58b1.png" alt="3rd Party Testing" className="h-full w-full object-cover" />
              </div>
              <h3 className="mb-2 font-display text-[15px] font-bold text-foreground">3rd Party Testing</h3>
              <p className="text-[12px] font-light leading-[1.7] text-muted-foreground">Independent accredited laboratories verify our results. We publish every certificate of analysis.</p>
            </div>
            
            <div className="relative z-10 text-center">
              <div className="mx-auto mb-4.5 flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl bg-secondary shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
                <img src="https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69edfc3e9fe87a999417aad5.png" alt="Dispatch" className="h-full w-full object-cover" />
              </div>
              <h3 className="mb-2 font-display text-[15px] font-bold text-foreground">Dispatch</h3>
              <p className="text-[12px] font-light leading-[1.7] text-muted-foreground">Freeze-dried and sealed for maximum stability. Dispatched within 48 hours with temperature-controlled packaging.</p>
            </div>
          </div>
        </section>

        {/* DARK STRIP - CATEGORIES */}
        <section className="border-t border-border bg-secondary px-5 py-20 md:px-12">
          <div className="mx-auto max-w-[1200px]">
            <div className="mb-12 text-center">
              <div className="mb-4 inline-flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[3.5px] text-gold before:h-px before:w-5 before:bg-gold/60 after:h-px after:w-5 after:bg-gold/60">
                Research Areas
              </div>
              <h2 className="font-display text-[clamp(28px,3.5vw,44px)] font-extrabold leading-[1.1] tracking-[-0.3px] text-foreground">
                Six Pillars of <span className="text-gold-light text-gold">Human Optimisation</span>
              </h2>
            </div>
            
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {categories.map((cat) => (
                <Link to={`/shop?cat=${cat.id}`} key={cat.id} className="group relative overflow-hidden rounded-[6px] border border-border bg-[#1A1A1A] px-[26px] py-[32px] transition-all duration-300 hover:-translate-y-1 hover:border-gold-line hover:shadow-[0_14px_40px_rgba(0,0,0,0.4)]">
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] origin-left scale-x-0 bg-gold transition-transform duration-350 group-hover:scale-x-100" />
                  <div className="mb-5 flex h-[72px] w-[72px] items-center justify-center overflow-hidden rounded-[14px] bg-secondary text-gold shadow-[0_4px_16px_rgba(0,0,0,0.4)]">
                    <img src={cat.icon} alt={cat.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="mb-2.5 inline-block rounded-[12px] border border-gold-line bg-gold-soft px-2.5 py-[3px] text-[9px] font-bold uppercase tracking-[2px] text-gold">
                    {cat.count} Products
                  </div>
                  <h3 className="mb-2 font-display text-[17px] font-bold text-foreground">{cat.name}</h3>
                  <p className="text-[13px] font-light leading-[1.7] text-muted-foreground">{cat.desc}</p>
                  <div className="mt-4 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[1.5px] text-gold opacity-0 transition-all duration-300 -translate-x-2 group-hover:translate-x-0 group-hover:opacity-100">
                    Explore <ArrowRight className="h-3 w-3" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
