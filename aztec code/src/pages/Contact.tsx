import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MessageSquare, Mail, ArrowRight, Truck } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main>
        {/* HERO SECTION */}
        <section className="relative overflow-hidden border-b border-border bg-[linear-gradient(160deg,#0D0A00_0%,#0C0C0C_100%)] px-5 pb-20 pt-[140px] text-center md:px-12">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_70%_at_50%_110%,hsla(var(--gold)/0.07)_0%,transparent_60%)]" />
          <div className="absolute inset-0 opacity-[0.03] bg-[repeating-linear-gradient(0deg,hsl(var(--gold))_0,hsl(var(--gold))_1px,transparent_1px,transparent_32px),repeating-linear-gradient(90deg,hsl(var(--gold))_0,hsl(var(--gold))_1px,transparent_1px,transparent_32px)]" />
          
          <div className="relative z-10 mx-auto max-w-[680px]">
            <div className="mb-4 inline-flex items-center justify-center gap-2.5 text-[10px] font-bold uppercase tracking-[3.5px] text-gold before:h-px before:w-5 before:bg-gold/60 after:h-px after:w-5 after:bg-gold/60">
              Get in Touch
            </div>
            <h1 className="mb-3.5 font-display text-[clamp(30px,4vw,50px)] font-black leading-[1.1] text-foreground">
              Contact <span className="text-gold">Aztec Vitalis</span>
            </h1>
            <p className="text-[15px] font-light leading-[1.85] text-muted-foreground">
              Our team is available 7 days a week. We typically respond within 2 hours during business hours.
            </p>
          </div>
        </section>

        {/* CONTACT CONTENT */}
        <section className="mx-auto max-w-[1160px] px-5 py-20 md:px-12">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_1.4fr]">
            
            {/* Contact Info */}
            <div>
              <div className="mb-4 inline-flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[3.5px] text-gold before:h-px before:w-5 before:bg-gold/60 after:h-px after:w-5 after:bg-gold/60">
                Contact Info
              </div>
              <h2 className="mb-8 font-display text-[clamp(28px,3.5vw,44px)] font-extrabold leading-[1.1] tracking-[-0.3px] text-foreground">
                We're <span className="text-gold">Here</span> for You
              </h2>
              
              <div className="flex flex-col gap-3">
                <div className="flex items-start gap-3.5 rounded-[6px] border border-border bg-card px-[22px] py-5 transition-all duration-300 hover:border-gold-line hover:shadow-[0_8px_24px_rgba(0,0,0,0.3)]">
                  <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center overflow-hidden rounded-[10px] bg-secondary">
                    <img src="https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69edfc3e05d4199001af3921.png" alt="Email" className="h-full w-full object-cover" />
                  </div>
                  <div>
                    <div className="mb-[3px] text-[9px] font-bold uppercase tracking-[2px] text-gold">Email</div>
                    <div className="mb-[2px] text-[14px] font-semibold text-foreground">support@aztecvitalis.co.za</div>
                    <div className="text-[11px] text-muted-foreground">Response within 2 hours (Mon–Sat)</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3.5 rounded-[6px] border border-border bg-card px-[22px] py-5 transition-all duration-300 hover:border-gold-line hover:shadow-[0_8px_24px_rgba(0,0,0,0.3)]">
                  <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center overflow-hidden rounded-[10px] bg-secondary">
                    <img src="https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69edfc370d66f2a6654af1c1.png" alt="WhatsApp" className="h-full w-full object-cover" />
                  </div>
                  <div>
                    <div className="mb-[3px] text-[9px] font-bold uppercase tracking-[2px] text-gold">WhatsApp</div>
                    <div className="mb-[2px] text-[14px] font-semibold text-foreground">+27 81 555 0000</div>
                    <div className="text-[11px] text-muted-foreground">Mon–Fri, 08:00–18:00 SAST</div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-[6px] border border-border bg-card px-[22px] py-5 transition-all duration-300 hover:border-gold-line hover:shadow-[0_8px_24px_rgba(0,0,0,0.3)]">
                  <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center overflow-hidden rounded-[10px] bg-secondary">
                    <img src="https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69edfc1bb0e5e2bb7fdbaca3.png" alt="Live Chat" className="h-full w-full object-cover" />
                  </div>
                  <div>
                    <div className="mb-[3px] text-[9px] font-bold uppercase tracking-[2px] text-gold">Live Chat</div>
                    <div className="mb-[2px] text-[14px] font-semibold text-foreground">Available on site</div>
                    <div className="text-[11px] text-muted-foreground">Weekdays 08:00–20:00 SAST</div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-[6px] border border-border bg-card px-[22px] py-5 transition-all duration-300 hover:border-gold-line hover:shadow-[0_8px_24px_rgba(0,0,0,0.3)]">
                  <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center overflow-hidden rounded-[10px] bg-secondary">
                    <img src="https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69edfc3e9fe87a999417aad5.png" alt="Dispatch Hub" className="h-full w-full object-cover" />
                  </div>
                  <div>
                    <div className="mb-[3px] text-[9px] font-bold uppercase tracking-[2px] text-gold">Dispatch Hub</div>
                    <div className="mb-[2px] text-[14px] font-semibold text-foreground">Cape Town, South Africa</div>
                    <div className="text-[11px] text-muted-foreground">Nationwide delivery · 48hr dispatch</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="rounded-[6px] border border-border bg-card p-8">
              <h3 className="mb-6 font-display text-[20px] font-bold text-foreground">Send Us a Message</h3>
              <form 
                className="flex flex-col gap-3.5" 
                onSubmit={(e) => {
                  e.preventDefault();
                  // Form tracking will be hooked up here
                  console.log("Contact form submitted");
                  e.currentTarget.reset();
                }}
              >
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[9px] font-bold uppercase tracking-[1.5px] text-muted-foreground">First Name</label>
                    <input type="text" placeholder="John" className="w-full rounded-[3px] border border-border bg-white/5 px-[13px] py-[11px] font-sans text-[14px] text-foreground outline-none transition-colors focus:border-gold" />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[9px] font-bold uppercase tracking-[1.5px] text-muted-foreground">Last Name</label>
                    <input type="text" placeholder="Smith" className="w-full rounded-[3px] border border-border bg-white/5 px-[13px] py-[11px] font-sans text-[14px] text-foreground outline-none transition-colors focus:border-gold" />
                  </div>
                </div>
                
                <div>
                  <label className="mb-1.5 block text-[9px] font-bold uppercase tracking-[1.5px] text-muted-foreground">Email Address</label>
                  <input type="email" placeholder="john@example.com" className="w-full rounded-[3px] border border-border bg-white/5 px-[13px] py-[11px] font-sans text-[14px] text-foreground outline-none transition-colors focus:border-gold" />
                </div>
                
                <div>
                  <label className="mb-1.5 block text-[9px] font-bold uppercase tracking-[1.5px] text-muted-foreground">Subject</label>
                  <select className="w-full appearance-none rounded-[3px] border border-border bg-white/5 px-[13px] py-[11px] font-sans text-[14px] text-foreground outline-none transition-colors focus:border-gold">
                    <option className="bg-card text-foreground">Order Enquiry</option>
                    <option className="bg-card text-foreground">Product Information</option>
                    <option className="bg-card text-foreground">Protocol Advice</option>
                    <option className="bg-card text-foreground">Shipping & Delivery</option>
                    <option className="bg-card text-foreground">Returns & Refunds</option>
                    <option className="bg-card text-foreground">Wholesale / B2B</option>
                    <option className="bg-card text-foreground">Other</option>
                  </select>
                </div>
                
                <div>
                  <label className="mb-1.5 block text-[9px] font-bold uppercase tracking-[1.5px] text-muted-foreground">Message</label>
                  <textarea placeholder="How can we help you?" className="min-h-[96px] w-full resize-y rounded-[3px] border border-border bg-white/5 px-[13px] py-[11px] font-sans text-[14px] text-foreground outline-none transition-colors focus:border-gold" />
                </div>
                
                <button type="submit" className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-[3px] bg-gold px-8 py-[14px] text-[11px] font-extrabold uppercase tracking-[2px] text-black transition-all duration-250 hover:-translate-y-[2px] hover:bg-gold-hover hover:shadow-[0_8px_28px_rgba(201,168,76,0.45)]">
                  Send Message <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </div>
            
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
