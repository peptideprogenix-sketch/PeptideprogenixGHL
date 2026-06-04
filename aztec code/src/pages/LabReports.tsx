import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Download, FlaskConical, ShieldCheck } from "lucide-react";

import { products } from "@/data/products";

export default function LabReports() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="min-h-screen pt-[68px]">
        {/* Page Hero */}
        <div className="relative overflow-hidden border-b border-border bg-gradient-to-br from-[#0D0A00] to-[#0C0C0C] px-12 pb-20 pt-[140px] text-center">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_70%_at_50%_110%,hsla(var(--gold)/0.07)_0%,transparent_60%)]" />
          <div className="absolute inset-0 opacity-[0.03] bg-[repeating-linear-gradient(0deg,hsl(var(--gold))_0,hsl(var(--gold))_1px,transparent_1px,transparent_32px),repeating-linear-gradient(90deg,hsl(var(--gold))_0,hsl(var(--gold))_1px,transparent_1px,transparent_32px)]" />
          
          <div className="relative mx-auto max-w-[680px]">
            <div className="mb-[18px] inline-flex items-center justify-center gap-2.5 text-[10px] font-bold uppercase tracking-[3.5px] text-gold before:block before:h-px before:w-5 before:bg-gold/60 after:block after:h-px after:w-5 after:bg-gold/60">
              Transparency
            </div>
            <h1 className="mb-3.5 font-display text-[clamp(30px,4vw,50px)] font-black leading-[1.1] text-foreground">
              Certificates of <span className="text-gold">Analysis</span>
            </h1>
            <p className="text-[15px] font-light leading-[1.85] text-muted-foreground">
              Every batch tested. Every result published. This is what pharmaceutical-grade actually means.
            </p>
          </div>
        </div>

        {/* Lab Banner */}
        <div className="mx-auto my-9 max-w-[1120px] px-5 md:px-12">
          <div className="flex items-center gap-4.5 rounded-[6px] border border-border border-l-[3px] border-l-gold bg-card px-8 py-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[8px] bg-secondary">
              <img src="https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69edfc1bb0e5e2bb7fdbaca5.png" alt="Lab Tested" className="h-full w-full object-cover" />
            </div>
            <div>
              <h3 className="mb-1 font-display text-[17px] font-bold text-foreground">100% Third-Party Verified</h3>
              <p className="text-[13px] text-muted-foreground">All CoAs issued by accredited independent laboratories. No self-certification.</p>
            </div>
          </div>
        </div>

        {/* Lab Reports Grid */}
        <div className="mx-auto max-w-[1160px] px-5 pb-20 md:px-12">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <div key={product.id} className="group rounded-[6px] border border-border bg-card p-5.5 transition-all duration-300 hover:-translate-y-1 hover:border-gold-line hover:shadow-[0_12px_32px_rgba(0,0,0,0.4)]">
                
                <div className="mb-3.5 flex items-start justify-between">
                  <div>
                    <div className="font-display text-[16px] font-bold text-foreground">{product.name}</div>
                    <div className="mt-1 text-[11px] text-muted-foreground">{product.subtitle}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-[20px] font-medium text-[#2ECC71]">99.9%</div>
                    <div className="text-[9px] text-muted-foreground">Verified Purity</div>
                  </div>
                </div>
                
                <div className="mb-3.5 flex flex-col gap-1.5 border-y border-border py-3">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-muted-foreground">Batch ID</span>
                    <span className="font-mono text-foreground/60">AV-{String(product.id).padStart(3,'0')}-2026</span>
                  </div>
                  <div className="flex justify-between text-[11px]">
                    <span className="text-muted-foreground">Test Date</span>
                    <span className="font-mono text-foreground/60">Mar {10 + product.id} 2026</span>
                  </div>
                  <div className="flex justify-between text-[11px]">
                    <span className="text-muted-foreground">Method</span>
                    <span className="font-mono text-foreground/60">HPLC-MS</span>
                  </div>
                  <div className="flex justify-between text-[11px]">
                    <span className="text-muted-foreground">Laboratory</span>
                    <span className="font-mono text-foreground/60">Analytical Labs SA</span>
                  </div>
                </div>
                
                <button className="flex w-full items-center justify-center gap-1.5 rounded-[3px] bg-gold py-2.5 font-sans text-[10px] font-extrabold uppercase tracking-[1.5px] text-black transition-all duration-200 hover:bg-gold-hover hover:shadow-[0_4px_16px_rgba(201,168,76,0.4)]">
                  <Download className="h-3.5 w-3.5" />
                  Download CoA
                </button>
                
              </div>
            ))}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
