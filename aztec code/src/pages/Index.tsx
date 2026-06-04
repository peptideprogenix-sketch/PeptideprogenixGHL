import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Link } from "react-router-dom";
import { 
  ArrowRight, 
  Activity, 
  Dumbbell, 
  Brain, 
  Hourglass, 
  Flame, 
  Heart, 
  ShieldCheck, 
  FlaskConical, 
  TestTube, 
  Truck, 
  ShieldAlert,
  Check,
  Shield,
  Star
} from "lucide-react";
import { products } from "@/data/products";

const categories = [
  { id: 'recovery', name: 'Recovery', count: 6, desc: 'Accelerate tissue repair and reduce systemic inflammation.', icon: 'https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69ee02ff05d4199001b03286.png' },
  { id: 'performance', name: 'Performance', count: 5, desc: 'Enhance endurance, strength, and physical output.', icon: 'https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69edfc1b9fe87a999417a580.png' },
  { id: 'cognitive', name: 'Cognitive', count: 4, desc: 'Optimize neuroplasticity and mental acuity.', icon: 'https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69edfc3fb0e5e2bb7fdbb17c.png' },
  { id: 'anti-aging', name: 'Anti-Aging', count: 4, desc: 'Cellular rejuvenation and longevity support.', icon: 'https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69edfc4205d4199001af398b.png' },
  { id: 'fat-burning', name: 'Fat Burning', count: 3, desc: 'Metabolic optimization and lipolysis.', icon: 'https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69edfc370d66f2a6654af1c2.png' },
  { id: 'vitality', name: 'Vitality', count: 2, desc: 'Hormonal balance and overall wellbeing.', icon: 'https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69edfc37717d5dd4e11516b5.png' },
];

const featuredProducts = products.slice(0, 4);
import { useCart } from "@/contexts/CartContext";

export default function Index() {
  const { addToCart } = useCart();
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main>
        {/* HERO SECTION */}
        <section className="relative flex min-h-screen items-center overflow-hidden px-5 pb-20 pt-[100px] md:px-12">
          {/* Backgrounds */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_65%_40%,hsla(var(--gold)/0.07)_0%,transparent_60%),radial-gradient(ellipse_40%_40%_at_15%_75%,hsla(var(--gold)/0.04)_0%,transparent_55%),linear-gradient(160deg,hsl(var(--background))_0%,hsl(var(--card))_50%,hsl(var(--background))_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(hsla(var(--gold)/0.04)_1px,transparent_1px),linear-gradient(90deg,hsla(var(--gold)/0.04)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_70%_at_center,black_20%,transparent_78%)]" />
          <div className="absolute inset-0 opacity-[0.025] bg-[repeating-linear-gradient(45deg,hsl(var(--gold))_0,hsl(var(--gold))_1px,transparent_1px,transparent_32px),repeating-linear-gradient(-45deg,hsl(var(--gold))_0,hsl(var(--gold))_1px,transparent_1px,transparent_32px)]" />
          
          <div className="relative z-10 mx-auto grid w-full max-w-[1160px] grid-cols-1 items-center gap-20 lg:grid-cols-2">
            
            {/* Hero Left */}
            <div className="reveal">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-[9px] font-bold uppercase tracking-[3px] text-gold">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" />
                Pharmaceutical Grade Peptides
              </div>
              
              <h1 className="mb-6 font-display text-[clamp(42px,6vw,74px)] font-black leading-[1.0] tracking-[-1px] text-foreground">
                Forged in <span className="text-gold">Ancient Fire.</span>
                <span className="mt-1 block font-sans text-[0.72em] font-light uppercase tracking-[2px] text-muted-foreground/60">Modern Precision.</span>
              </h1>
              
              <p className="mb-10 max-w-[460px] text-[15px] font-light leading-[1.9] text-muted-foreground">
                The Aztec warriors didn't just survive - they optimised. Aztec Vitalis brings that same relentless precision to peptide therapy for the modern human.
              </p>
              
              <div className="mb-11 flex flex-wrap gap-3.5">
                <Link to="/shop" className="inline-flex items-center gap-2 rounded-[3px] bg-gold px-8 py-3.5 font-sans text-[11px] font-extrabold uppercase tracking-[2px] text-black transition-all duration-250 hover:-translate-y-[2px] hover:bg-gold-hover hover:shadow-[0_8px_28px_rgba(201,168,76,0.45)]">
                  Explore Products <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/science" className="inline-flex items-center gap-2 rounded-[3px] border-[1.5px] border-gold-line bg-transparent px-8 py-3.5 font-sans text-[11px] font-bold uppercase tracking-[2px] text-gold transition-all duration-250 hover:-translate-y-[2px] hover:border-gold hover:bg-gold-soft">
                  The Science
                </Link>
              </div>
              
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <div className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.5px] text-muted-foreground/40">
                  <div className="flex h-4 w-4 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-[8px] text-gold">✓</div>
                  99.9% Purity
                </div>
                <div className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.5px] text-muted-foreground/40">
                  <div className="flex h-4 w-4 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-[8px] text-gold">✓</div>
                  GMP Certified
                </div>
                <div className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.5px] text-muted-foreground/40">
                  <div className="flex h-4 w-4 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-[8px] text-gold">✓</div>
                  3rd Party Tested
                </div>
              </div>
            </div>
            
            {/* Hero Right */}
            <div className="flex w-full items-center justify-center reveal mt-10 mb-[-40px] sm:mb-0">
              <div className="relative flex aspect-square w-full max-w-[440px] items-center justify-center">
                {/* Visual Rings */}
                <div className="absolute h-[75%] w-[75%] animate-rotate-slow rounded-full border border-gold/15" />
                <div className="absolute h-[100%] w-[100%] animate-rotate-slow rounded-full border border-dashed border-gold/15 [animation-direction:reverse] [animation-duration:50s]" />
                
                {/* Vials */}
<div className="absolute flex items-end justify-center -space-x-12 sm:-space-x-20 lg:-space-x-28">
                  <div className="flex animate-float-vial flex-col items-center">
                    <img src="https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69ee4a259fe87a999426baf1.png" alt="BPC-157" className="-mb-10 sm:-mb-12 lg:-mb-14 h-[330px] sm:h-[390px] lg:h-[450px] w-auto object-contain drop-shadow-[0_0_30px_rgba(201,168,76,0.15)]" />
                    <div className="relative z-10 text-[12px] font-extrabold uppercase tracking-[1.5px] text-gold">BPC-157</div>
                  </div>
                  
                  <div className="relative z-10 flex animate-float-vial flex-col items-center [animation-delay:-1.2s]">
                    <img src="https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69ee536705d4199001c02ea0.png" alt="Semax" className="-mb-10 sm:-mb-12 lg:-mb-14 h-[330px] sm:h-[390px] lg:h-[450px] w-auto object-contain drop-shadow-[0_0_30px_rgba(201,168,76,0.15)]" />
                    <div className="relative z-10 text-[12px] font-extrabold uppercase tracking-[1.5px] text-gold">Semax</div>
                  </div>
                  
                  <div className="flex animate-float-vial flex-col items-center [animation-delay:-0.6s]">
                    <img src="https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69eefb28717d5dd4e14b2eea.png" alt="AOD-9604" className="-mb-10 sm:-mb-12 lg:-mb-14 h-[330px] sm:h-[390px] lg:h-[450px] w-auto object-contain drop-shadow-[0_0_30px_rgba(201,168,76,0.15)]" />
                    <div className="relative z-10 text-[12px] font-extrabold uppercase tracking-[1.5px] text-gold">AOD-9604</div>
                  </div>
                </div>
                
                {/* Floating Stats */}
                <div className="absolute -right-2 top-12 z-20 rounded-[6px] border border-border bg-card/95 p-3 px-4.5 backdrop-blur-[10px] sm:-right-6 sm:top-16">
                  <div className="font-mono text-[22px] font-medium leading-none text-gold">40K+</div>
                  <div className="mt-0.5 text-[10px] font-medium uppercase tracking-[1px] text-muted-foreground">Customers</div>
                </div>
                
                <div className="absolute -left-2 bottom-16 z-20 rounded-[6px] border border-border bg-card/95 p-3 px-4.5 backdrop-blur-[10px] sm:-left-6 sm:bottom-24">
                  <div className="font-mono text-[22px] font-medium leading-none text-gold">99.9%</div>
                  <div className="mt-0.5 text-[10px] font-medium uppercase tracking-[1px] text-muted-foreground">Avg Purity</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TRUST STRIP */}
        <div className="overflow-hidden border-y border-border bg-secondary py-4 px-5 md:px-12">
          <div className="flex w-max animate-scroll-strip">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex shrink-0">
                <div className="flex items-center gap-2.5 whitespace-nowrap px-10 text-[10px] font-bold uppercase tracking-[2px] text-muted-foreground">
                  <img src="https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69ee02520d66f2a6654bd477.png" alt="99.9% Purity" className="h-5 w-5 object-contain" /> 99.9% Purity
                </div>
                <div className="flex items-center gap-2.5 whitespace-nowrap px-10 text-[10px] font-bold uppercase tracking-[2px] text-muted-foreground">
                  <img src="https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69ee07b7717d5dd4e116c2c2.png" alt="GMP Certified" className="h-5 w-5 object-contain" /> GMP Certified
                </div>
                <div className="flex items-center gap-2.5 whitespace-nowrap px-10 text-[10px] font-bold uppercase tracking-[2px] text-muted-foreground">
                  <img src="https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69ee07c3b0e5e2bb7fdd58b1.png" alt="3rd Party Tested" className="h-5 w-5 object-contain" /> 3rd Party Tested
                </div>
                <div className="flex items-center gap-2.5 whitespace-nowrap px-10 text-[10px] font-bold uppercase tracking-[2px] text-muted-foreground">
                  <img src="https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69edfc3e9fe87a999417aad5.png" alt="Free Shipping" className="h-5 w-5 object-contain" /> Free Shipping R1,500+
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CATEGORIES SECTION */}
        <section className="mx-auto max-w-[1160px] px-5 py-24 md:px-12">
          <div className="mb-14 text-center">
            <div className="mb-4 inline-flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[3.5px] text-gold before:h-px before:w-5 before:bg-gold/60 after:h-px after:w-5 after:bg-gold/60">
              Product Categories
            </div>
            <h2 className="mb-4 font-display text-[clamp(28px,3.5vw,44px)] font-extrabold leading-[1.1] tracking-[-0.3px] text-foreground">
              The Warrior's <span className="text-gold">Arsenal</span>
            </h2>
            <p className="mx-auto max-w-[540px] text-[15px] font-light leading-[1.85] text-muted-foreground">
              Six precision protocols derived from ancient knowledge and validated by modern biochemistry.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => (
              <Link to={`/shop?cat=${cat.id}`} key={cat.id} className="group relative overflow-hidden rounded-[6px] border border-border bg-card px-[26px] py-[32px] transition-all duration-300 hover:-translate-y-1 hover:border-gold-line hover:shadow-[0_14px_40px_rgba(0,0,0,0.4)]">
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
        </section>

        {/* FEATURED PRODUCTS */}
        <section className="border-y border-border bg-secondary px-5 py-24 md:px-12">
          <div className="mx-auto max-w-[1160px]">
            <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
              <div>
                <div className="mb-4 inline-flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[3.5px] text-gold before:h-px before:w-5 before:bg-gold/60 after:h-px after:w-5 after:bg-gold/60">
                  Best Sellers
                </div>
                <h2 className="font-display text-[clamp(28px,3.5vw,44px)] font-extrabold leading-[1.1] tracking-[-0.3px] text-foreground">
                  Most Popular <span className="text-gold">Compounds</span>
                </h2>
              </div>
              <Link to="/shop" className="inline-flex items-center gap-2 rounded-[3px] border-[1.5px] border-gold-line bg-transparent px-8 py-3 text-[11px] font-bold uppercase tracking-[2px] text-gold transition-all duration-250 hover:-translate-y-[2px] hover:border-gold hover:bg-gold-soft">
                View All Products <ArrowRight className="h-3 w-3" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {featuredProducts.map((product) => (
                <Link to={`/product/${product.id}`} key={product.id} className="group overflow-hidden rounded-[6px] border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-gold-line hover:shadow-[0_16px_40px_rgba(0,0,0,0.5)]">
                  <div className="relative flex h-[172px] items-center justify-center overflow-hidden border-b border-border bg-gradient-to-br from-[#111] to-[#180F00]">
                    <div className="absolute bottom-0 left-1/2 h-[80px] w-[80px] -translate-x-1/2 bg-[radial-gradient(circle,hsla(var(--gold)/0.15)_0%,transparent_70%)]" />
                    
                    {product.badge && (
                      <div className={`absolute left-2.5 top-2.5 z-20 rounded-[3px] px-2.5 py-1 text-[8px] font-extrabold uppercase tracking-[1.5px] ${product.badgeClass}`}>
                        {product.badge}
                      </div>
                    )}
                    
                    {product.image ? (
                      <img src={product.image} alt={product.name} className="z-10 h-[85%] object-contain drop-shadow-xl" />
                    ) : (
                      <div className="flex flex-col items-center z-10">
                        <div className="h-[11px] w-[26px] rounded-t-[2px] bg-gold" />
                        <div className="relative h-[86px] w-[34px] overflow-hidden rounded-b-[17px] rounded-t-[3px] border border-gold/40 bg-gradient-to-b from-gold/20 via-gold/5 to-gold/12 shadow-[0_0_30px_rgba(201,168,76,0.08)]">
                          <div className="absolute left-[28%] top-0 h-full w-[14%] bg-white/5" />
                          <div className="absolute bottom-0 left-[2px] right-[2px] h-[58%] rounded-b-[15px] rounded-t-[1px] bg-gradient-to-b from-gold/30 to-gold/55" />
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="p-[18px]">
                    <div className="mb-1 text-[9px] font-bold uppercase tracking-[2.5px] text-gold/80">{product.cat}</div>
                    <h3 className="mb-0.5 font-display text-[15px] font-bold leading-[1.3] text-foreground">{product.name}</h3>
                    <div className="mb-3 text-[11px] text-muted-foreground">{product.subtitle}</div>
                    
                    <div className="mb-3.5 flex items-center gap-1.5">
                      <div className="flex gap-px text-[11px] text-gold">
                        <Star className="fill-current h-3 w-3" />
                        <Star className="fill-current h-3 w-3" />
                        <Star className="fill-current h-3 w-3" />
                        <Star className="fill-current h-3 w-3" />
                        <Star className="fill-current h-3 w-3" />
                      </div>
                      <span className="font-mono text-[10px] text-muted-foreground">({product.reviews})</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="font-mono text-[17px] font-medium text-gold">
                        R{product.price.toLocaleString()} <span className="text-[9px] text-muted-foreground">/{product.mg}</span>
                      </div>
                      <button 
                        onClick={(e) => {
                          e.preventDefault();
                          addToCart({
                            id: product.id,
                            name: product.name,
                            price: product.price,
                            quantity: 1,
                            image: product.image,
                            size: product.mg
                          });
                        }}
                        className="rounded-[3px] bg-gold px-4 py-2 text-[10px] font-extrabold uppercase tracking-[1.5px] text-black transition-colors hover:bg-gold-hover"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* SCIENCE BLOCK */}
        <section className="border-y border-border bg-background">
          <div className="mx-auto max-w-[1160px] px-5 py-24 md:px-12">
            <div className="grid grid-cols-1 items-center gap-20 lg:grid-cols-2">
              <div>
                <div className="mb-4 inline-flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[3.5px] text-gold before:h-px before:w-5 before:bg-gold/60 after:h-px after:w-5 after:bg-gold/60">
                  The Science
                </div>
                <h2 className="mb-6 font-display text-[clamp(28px,3.5vw,44px)] font-extrabold leading-[1.1] tracking-[-0.3px] text-foreground">
                  Validated by <span className="text-gold">Research</span>
                </h2>
                <p className="mb-8 text-[15px] font-light leading-[1.85] text-muted-foreground">
                  Our compounds aren't just synthesised; they're verified. We bridge the gap between ancient biological potential and modern pharmaceutical standards.
                </p>
                
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div className="group relative overflow-hidden rounded-[6px] border border-border bg-card p-7 transition-all duration-300 hover:border-gold-line hover:shadow-[0_8px_30px_rgba(0,0,0,0.4)]">
                    <div className="absolute left-0 right-0 top-0 h-[2px] origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
                    <div className="mb-1.5 font-mono text-[38px] font-medium leading-none text-gold">99.9%</div>
                    <div className="text-[10px] font-bold uppercase tracking-[1.5px] text-muted-foreground">Target Purity</div>
                  </div>
                  <div className="group relative overflow-hidden rounded-[6px] border border-border bg-card p-7 transition-all duration-300 hover:border-gold-line hover:shadow-[0_8px_30px_rgba(0,0,0,0.4)]">
                    <div className="absolute left-0 right-0 top-0 h-[2px] origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
                    <div className="mb-1.5 font-mono text-[38px] font-medium leading-none text-gold">100%</div>
                    <div className="text-[10px] font-bold uppercase tracking-[1.5px] text-muted-foreground">3rd Party Verified</div>
                  </div>
                </div>
                
                <Link to="/science" className="mt-10 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[2px] text-gold hover:underline">
                  Learn more about our standards <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              
              <div className="relative flex justify-center lg:justify-end">
                <div className="relative w-full max-w-[400px] aspect-square overflow-hidden rounded-[6px] border border-border bg-card shadow-[0_8px_30px_rgba(0,0,0,0.4)]">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsla(var(--gold)/0.1)_0%,transparent_70%)]" />
                  <img src="https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69ee38c70d66f2a66555ff91.png" alt="Science" className="absolute inset-0 h-full w-full object-contain p-6 opacity-90" />
                </div>
                <div className="absolute -bottom-6 -left-6 lg:-left-12 rounded-[6px] border border-border bg-card/95 p-6 text-foreground shadow-[0_8px_30px_rgba(0,0,0,0.4)] backdrop-blur-md flex flex-col items-center text-center">
                  <img src="https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69ee38c70d66f2a66555ff91.png" alt="HPLC Verification" className="mb-3 h-14 w-14 object-contain" />
                  <div className="font-display text-[15px] font-bold">HPLC Verified</div>
                  <div className="text-[11px] text-muted-foreground">Certified Analysis</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* UNCOMPROMISING QUALITY */}
        <section className="bg-background px-5 py-24 md:px-12">
          <div className="mx-auto max-w-[1160px]">
            <div className="mb-14 text-center">
              <div className="mb-4 inline-flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[3.5px] text-gold before:h-px before:w-5 before:bg-gold/60 after:h-px after:w-5 after:bg-gold/60">
                Our Standards
              </div>
              <h2 className="font-display text-[clamp(28px,3.5vw,44px)] font-extrabold leading-[1.1] tracking-[-0.3px] text-foreground">
                Built on <span className="text-gold-light text-gold">Uncompromising</span> Quality
              </h2>
            </div>
            
            <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="group rounded-[6px] border border-white/5 bg-white/5 px-[18px] py-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-gold-line hover:bg-gold-soft">
                <div className="mx-auto mb-4.5 flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl bg-secondary p-4 shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
                  <img src="https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69ee07b7717d5dd4e116c2c2.png" alt="GMP Certified Synthesis" className="h-full w-full object-contain" />
                </div>
                <h3 className="mb-2 font-display text-[15px] font-bold text-foreground">GMP Certified Synthesis</h3>
                <p className="text-[12px] leading-[1.65] text-muted-foreground">All peptides synthesised in GMP-certified facilities following pharmaceutical manufacturing standards.</p>
              </div>
              
              <div className="group rounded-[6px] border border-white/5 bg-white/5 px-[18px] py-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-gold-line hover:bg-gold-soft">
                <div className="mx-auto mb-4.5 flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl bg-secondary p-4 shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
                  <img src="https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69ee07c3b0e5e2bb7fdd58b1.png" alt="Third-Party Tested" className="h-full w-full object-contain" />
                </div>
                <h3 className="mb-2 font-display text-[15px] font-bold text-foreground">Third-Party Tested</h3>
                <p className="text-[12px] leading-[1.65] text-muted-foreground">Independent laboratory verification of every batch. No self-certification. Every CoA published publicly.</p>
              </div>
              
              <div className="group rounded-[6px] border border-white/5 bg-white/5 px-[18px] py-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-gold-line hover:bg-gold-soft">
                <div className="mx-auto mb-4.5 flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl bg-secondary p-4 shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
                  <img src="https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69edfc3e9fe87a999417aad5.png" alt="Free Shipping" className="h-full w-full object-contain" />
                </div>
                <h3 className="mb-2 font-display text-[15px] font-bold text-foreground">Free Shipping R1,500+</h3>
                <p className="text-[12px] leading-[1.65] text-muted-foreground">Nationwide overnight courier delivery. Temperature-controlled packaging for product integrity.</p>
              </div>
              
              <div className="group rounded-[6px] border border-white/5 bg-white/5 px-[18px] py-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-gold-line hover:bg-gold-soft">
                <div className="mx-auto mb-4.5 flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl bg-secondary p-4 shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
                  <img src="https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69ee03a19fe87a999418b9ba.png" alt="30-Day Guarantee" className="h-full w-full object-contain" />
                </div>
                <h3 className="mb-2 font-display text-[15px] font-bold text-foreground">30-Day Guarantee</h3>
                <p className="text-[12px] leading-[1.65] text-muted-foreground">Not satisfied? Full 30-day money-back guarantee - no questions asked.</p>
              </div>
            </div>
          </div>
        </section>

        {/* NEWSLETTER */}
        <section className="border-t border-border bg-secondary px-5 py-20 md:px-12">
          <div className="mx-auto max-w-[560px] text-center">
            <h2 className="mb-4 font-display text-[clamp(24px,3vw,36px)] font-extrabold leading-[1.1] tracking-[-0.3px] text-foreground">
              Join the <span className="text-gold">Inner Circle</span>
            </h2>
            <p className="text-[14px] font-light leading-[1.8] text-muted-foreground">
              Get access to exclusive protocol guides, new compound drops, and research updates.
            </p>
            
            <form 
              className="mt-7 flex overflow-hidden rounded-[3px] border border-border bg-card" 
              onSubmit={(e) => {
                e.preventDefault();
                const email = (e.currentTarget.elements.namedItem('email') as HTMLInputElement).value;
                if (email) {
                  // Form tracking will be hooked up here
                  console.log("Newsletter signup:", email);
                  e.currentTarget.reset();
                }
              }}
            >
              <input 
                type="email" 
                name="email"
                required
                placeholder="Enter your email address" 
                className="flex-1 bg-transparent px-5 py-[15px] text-[14px] font-sans text-foreground outline-none placeholder:text-muted-foreground"
              />
              <button type="submit" className="whitespace-nowrap bg-gold px-[26px] py-[15px] text-[10px] font-extrabold uppercase tracking-[2px] text-black transition-colors hover:bg-gold-hover">
                Subscribe
              </button>
            </form>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
