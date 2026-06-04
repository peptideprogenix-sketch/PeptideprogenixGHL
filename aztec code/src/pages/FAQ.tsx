import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  { id: 1, q: "Are your peptides safe to use?", a: "All Aztec Vitalis peptides are synthesised to pharmaceutical standards and third-party tested. They are sold for research purposes. Consult a qualified healthcare professional before beginning any peptide protocol.", cat: "peptides" },
  { id: 2, q: "What does '99.9% purity' actually mean?", a: "99.9% purity means that 99.9% of the compound in the vial is the target peptide molecule, verified via HPLC. Our certificates of analysis are published on the Lab Reports page.", cat: "quality" },
  { id: 3, q: "How do I reconstitute the peptides?", a: "We recommend using bacteriostatic water. You can find our reconstitution calculator on every product page to help you determine the correct ratios.", cat: "peptides" },
  { id: 4, q: "How long does shipping take?", a: "Orders placed before 2 PM are dispatched the same day. Standard shipping takes 2-3 business days. Overnight shipping is available at checkout.", cat: "shipping" },
  { id: 5, q: "Do you ship internationally?", a: "Currently, we only ship within South Africa. We are working on expanding our logistics network to support international orders.", cat: "shipping" },
  { id: 6, q: "What payment methods do you accept?", a: "We accept Visa, Mastercard, EFT, and Ozow secure payments.", cat: "ordering" },
  { id: 7, q: "How should I store my peptides?", a: "Lyophilised (freeze-dried) peptides should be stored in the freezer (-20°C) for long-term storage. Once reconstituted, they must be kept in the refrigerator (2-8°C) and used within 30 days.", cat: "peptides" },
];

const filters = [
  { id: "all", label: "All Questions" },
  { id: "ordering", label: "Ordering" },
  { id: "peptides", label: "Peptides" },
  { id: "shipping", label: "Shipping" },
  { id: "quality", label: "Quality" },
];

export default function FAQ() {
  const [activeTab, setActiveTab] = useState("all");
  const [openId, setOpenId] = useState<number | null>(null);

  const filteredFaqs = faqs.filter(faq => activeTab === "all" || faq.cat === activeTab);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="min-h-screen pt-[68px]">
        {/* Page Hero */}
        <div className="relative overflow-hidden border-b border-border bg-gradient-to-br from-[#0D0A00] to-[#0C0C0C] px-5 pb-20 pt-[140px] text-center md:px-12">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_70%_at_50%_110%,hsla(var(--gold)/0.07)_0%,transparent_60%)]" />
          <div className="absolute inset-0 opacity-[0.03] bg-[repeating-linear-gradient(0deg,hsl(var(--gold))_0,hsl(var(--gold))_1px,transparent_1px,transparent_32px),repeating-linear-gradient(90deg,hsl(var(--gold))_0,hsl(var(--gold))_1px,transparent_1px,transparent_32px)]" />
          
          <div className="relative mx-auto max-w-[680px]">
            <div className="mb-[18px] inline-flex items-center justify-center gap-2.5 text-[10px] font-bold uppercase tracking-[3.5px] text-gold before:block before:h-px before:w-5 before:bg-gold/60 after:block after:h-px after:w-5 after:bg-gold/60">
              Knowledge Base
            </div>
            <h1 className="mb-3.5 font-display text-[clamp(30px,4vw,50px)] font-black leading-[1.1] text-foreground">
              Frequently Asked <span className="text-gold">Questions</span>
            </h1>
            <p className="text-[15px] font-light leading-[1.85] text-muted-foreground">
              Everything you need to know about peptides, our products, ordering, and protocols.
            </p>
          </div>
        </div>

        {/* FAQ Content */}
        <div className="mx-auto max-w-[860px] px-5 pb-20 pt-14 md:px-12">
          <div className="mb-9 flex flex-wrap gap-2">
            {filters.map(filter => (
              <button
                key={filter.id}
                onClick={() => setActiveTab(filter.id)}
                className={cn(
                  "rounded-[3px] border border-border bg-transparent px-4.5 py-2 font-sans text-[10px] font-bold uppercase tracking-[1.5px] text-muted-foreground transition-all duration-200 hover:border-gold hover:bg-gold hover:text-black",
                  activeTab === filter.id && "border-gold bg-gold text-black"
                )}
              >
                {filter.label}
              </button>
            ))}
          </div>
          
          <div className="flex flex-col gap-2">
            {filteredFaqs.map((faq) => (
              <div 
                key={faq.id} 
                className={cn(
                  "overflow-hidden rounded-[6px] border border-border bg-card transition-colors duration-200",
                  openId === faq.id && "border-gold-line"
                )}
              >
                <div 
                  className="flex cursor-pointer select-none items-center justify-between gap-3.5 px-5.5 py-4.5"
                  onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                >
                  <h4 className="text-[14px] font-semibold leading-[1.4] text-foreground">{faq.q}</h4>
                  <div className={cn(
                    "flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border-[1.5px] border-gold-line text-[15px] text-gold transition-transform duration-300",
                    openId === faq.id && "rotate-45"
                  )}>
                    <Plus className="h-3 w-3" />
                  </div>
                </div>
                <div 
                  className={cn(
                    "grid transition-all duration-300 ease-in-out",
                    openId === faq.id ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="border-t border-border px-5.5 pb-4.5 pt-3.5 text-[14px] font-light leading-[1.85] text-muted-foreground">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
