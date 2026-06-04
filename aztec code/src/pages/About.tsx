import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main>
        {/* HERO */}
        <section className="relative overflow-hidden border-b border-border bg-[linear-gradient(160deg,#0D0A00_0%,#0C0C0C_100%)] px-5 pb-20 pt-[140px] text-center md:px-12">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_70%_at_50%_110%,hsla(var(--gold)/0.07)_0%,transparent_60%)]" />
          <div className="absolute inset-0 opacity-[0.03] bg-[repeating-linear-gradient(0deg,hsl(var(--gold))_0,hsl(var(--gold))_1px,transparent_1px,transparent_32px),repeating-linear-gradient(90deg,hsl(var(--gold))_0,hsl(var(--gold))_1px,transparent_1px,transparent_32px)]" />
          
          <div className="relative z-10 mx-auto max-w-[680px]">
            <div className="mb-4 inline-flex items-center justify-center gap-2.5 text-[10px] font-bold uppercase tracking-[3.5px] text-gold before:h-px before:w-5 before:bg-gold/60 after:h-px after:w-5 after:bg-gold/60">
              Our Story
            </div>
            <h1 className="mb-3.5 font-display text-[clamp(30px,4vw,50px)] font-black leading-[1.1] text-foreground">
              The <span className="text-gold">Aztec Vitalis</span> Mission
            </h1>
            <p className="text-[15px] font-light leading-[1.85] text-muted-foreground">
              We started where all warriors start - with the question: what is my body truly capable of?
            </p>
          </div>
        </section>

        {/* MISSION */}
        <section className="mx-auto max-w-[1160px] px-5 py-24 md:px-12">
          <div className="grid grid-cols-1 items-start gap-20 md:grid-cols-2">
            <div>
              <div className="mb-4 inline-flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[3.5px] text-gold before:h-px before:w-5 before:bg-gold/60 after:h-px after:w-5 after:bg-gold/60">
                Mission
              </div>
              <h2 className="mb-4 font-display text-[clamp(28px,3.5vw,44px)] font-extrabold leading-[1.1] tracking-[-0.3px] text-foreground">
                We Exist to <span className="text-gold">Unlock</span> Human Potential
              </h2>
              <div className="my-5 h-[1.5px] w-12 bg-gold/60" />
            </div>
            
            <div>
              <p className="mb-4.5 text-[15px] font-light leading-[1.9] text-muted-foreground">
                The Aztec civilisation built the greatest empire in the ancient world not through luck, but through ruthless optimisation of the human body - their diet, their training, their recovery protocols were centuries ahead of their time.
              </p>
              <p className="mb-4.5 text-[15px] font-light leading-[1.9] text-muted-foreground">
                Aztec Vitalis was founded to bridge that ancient wisdom with modern peptide science. We believe every human deserves access to pharmaceutical-grade compounds that actually work - without the gatekeeping, without the markup, without the opacity.
              </p>
              <p className="mb-6 text-[15px] font-light leading-[1.9] text-muted-foreground">
                Every compound we offer is third-party tested, fully transparent in its sourcing, and backed by peer-reviewed research. We don't sell hope. We sell results.
              </p>
              <Link to="/science" className="inline-flex items-center gap-2 rounded-[3px] bg-gold px-8 py-3.5 text-[11px] font-extrabold uppercase tracking-[2px] text-black transition-all duration-250 hover:-translate-y-[2px] hover:bg-gold-hover hover:shadow-[0_8px_28px_rgba(201,168,76,0.45)]">
                Explore the Science <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* VALUES */}
        <section className="border-t border-border bg-secondary px-5 py-20 md:px-12">
          <div className="mx-auto max-w-[1160px]">
            <div className="text-center">
              <div className="mb-4 inline-flex items-center justify-center gap-2.5 text-[10px] font-bold uppercase tracking-[3.5px] text-gold before:h-px before:w-5 before:bg-gold/60 after:h-px after:w-5 after:bg-gold/60">
                Core Values
              </div>
              <h2 className="mb-4 font-display text-[clamp(28px,3.5vw,44px)] font-extrabold leading-[1.1] tracking-[-0.3px] text-foreground">
                What We <span className="text-gold">Stand For</span>
              </h2>
            </div>
            
            <div className="mt-11 grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-[6px] border border-border bg-card px-6 py-8 transition-all duration-300 hover:-translate-y-1 hover:border-gold-line hover:shadow-[0_12px_32px_rgba(0,0,0,0.4)]">
                <div className="mb-4 flex h-12 w-12 items-center justify-center overflow-hidden rounded-[8px] bg-secondary">
                  <img src="https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69edfc1b717d5dd4e1151281.png" alt="Radical Transparency" className="h-full w-full object-cover" />
                </div>
                <h3 className="mb-2.5 font-display text-[17px] font-bold text-foreground">Radical Transparency</h3>
                <p className="text-[13px] font-light leading-[1.8] text-muted-foreground">Every batch number, every purity result, every CoA is published and verifiable. No black boxes. No mystery ingredients.</p>
              </div>
              <div className="rounded-[6px] border border-border bg-card px-6 py-8 transition-all duration-300 hover:-translate-y-1 hover:border-gold-line hover:shadow-[0_12px_32px_rgba(0,0,0,0.4)]">
                <div className="mb-4 flex h-12 w-12 items-center justify-center overflow-hidden rounded-[8px] bg-secondary">
                  <img src="https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69edfc1b717d5dd4e1151282.png" alt="Pharmaceutical Standards" className="h-full w-full object-cover" />
                </div>
                <h3 className="mb-2.5 font-display text-[17px] font-bold text-foreground">Pharmaceutical Standards</h3>
                <p className="text-[13px] font-light leading-[1.8] text-muted-foreground">GMP-certified synthesis, HPLC verification, independent third-party testing. We hold ourselves to clinical trial standards.</p>
              </div>
              <div className="rounded-[6px] border border-border bg-card px-6 py-8 transition-all duration-300 hover:-translate-y-1 hover:border-gold-line hover:shadow-[0_12px_32px_rgba(0,0,0,0.4)]">
                <div className="mb-4 flex h-12 w-12 items-center justify-center overflow-hidden rounded-[8px] bg-secondary">
                  <img src="https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69edfc3e0d66f2a6654af28e.png" alt="Education First" className="h-full w-full object-cover" />
                </div>
                <h3 className="mb-2.5 font-display text-[17px] font-bold text-foreground">Education First</h3>
                <p className="text-[13px] font-light leading-[1.8] text-muted-foreground">We don't just sell compounds. We build warriors who understand exactly what they're putting in their bodies and why.</p>
              </div>
            </div>
          </div>
        </section>

        {/* TIMELINE */}
        <section className="mx-auto max-w-[760px] px-5 py-20 md:px-12">
          <div className="mb-6">
            <div className="mb-4 inline-flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[3.5px] text-gold before:h-px before:w-5 before:bg-gold/60 after:h-px after:w-5 after:bg-gold/60">
              Our Journey
            </div>
            <h2 className="mb-4 font-display text-[clamp(28px,3.5vw,44px)] font-extrabold leading-[1.1] tracking-[-0.3px] text-foreground">
              Built Over <span className="text-gold">Time</span>
            </h2>
          </div>
          
          <div className="relative pl-10 before:absolute before:bottom-0 before:left-[7px] before:top-0 before:w-px before:bg-gradient-to-b before:from-gold before:to-transparent">
            <div className="relative mb-9 before:absolute before:left-[-35px] before:top-1.5 before:h-[9px] before:w-[9px] before:rounded-full before:bg-gold before:shadow-[0_0_12px_rgba(201,168,76,0.5)]">
              <div className="mb-1 font-mono text-[11px] font-medium text-gold">2023</div>
              <h3 className="mb-1.5 font-display text-[17px] font-bold text-foreground">The Founding</h3>
              <p className="text-[13px] font-light leading-[1.7] text-muted-foreground">Started in a Cape Town biochemistry lab, born from frustration with the lack of transparent, pharmaceutical-grade peptides in the African market.</p>
            </div>
            <div className="relative mb-9 before:absolute before:left-[-35px] before:top-1.5 before:h-[9px] before:w-[9px] before:rounded-full before:bg-gold before:shadow-[0_0_12px_rgba(201,168,76,0.5)]">
              <div className="mb-1 font-mono text-[11px] font-medium text-gold">2024</div>
              <h3 className="mb-1.5 font-display text-[17px] font-bold text-foreground">GMP Certification</h3>
              <p className="text-[13px] font-light leading-[1.7] text-muted-foreground">Achieved full GMP certification and established our third-party testing partnership with accredited international laboratories.</p>
            </div>
            <div className="relative mb-9 before:absolute before:left-[-35px] before:top-1.5 before:h-[9px] before:w-[9px] before:rounded-full before:bg-gold before:shadow-[0_0_12px_rgba(201,168,76,0.5)]">
              <div className="mb-1 font-mono text-[11px] font-medium text-gold">2025</div>
              <h3 className="mb-1.5 font-display text-[17px] font-bold text-foreground">10,000 Warriors</h3>
              <p className="text-[13px] font-light leading-[1.7] text-muted-foreground">Reached 10,000 active customers across South Africa and began expansion into the broader sub-Saharan African market.</p>
            </div>
            <div className="relative mb-9 before:absolute before:left-[-35px] before:top-1.5 before:h-[9px] before:w-[9px] before:rounded-full before:bg-gold before:shadow-[0_0_12px_rgba(201,168,76,0.5)]">
              <div className="mb-1 font-mono text-[11px] font-medium text-gold">2026</div>
              <h3 className="mb-1.5 font-display text-[17px] font-bold text-foreground">40,000 Strong</h3>
              <p className="text-[13px] font-light leading-[1.7] text-muted-foreground">Now serving 40,000+ customers with 24 compounds across 6 protocols, dispatching within 48 hours to all major SA cities.</p>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
