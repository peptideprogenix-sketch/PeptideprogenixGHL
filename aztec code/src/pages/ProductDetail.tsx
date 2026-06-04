import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Star, Shield, FlaskConical, Truck, Heart, Minus, Plus } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { products } from "@/data/products";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id)) || products[0];
  const { addToCart } = useCart();
  
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState('how-it-works');
  const [reconWater, setReconWater] = useState('2');
  const [reconDose, setReconDose] = useState('250');
  
  const handleQtyChange = (delta: number) => {
    setQty(Math.max(1, qty + delta));
  };
  
  const calculateRecon = () => {
    const mg = parseFloat(product.mg);
    const ml = parseFloat(reconWater);
    const doseMcg = parseFloat(reconDose);
    
    if (isNaN(mg) || isNaN(ml) || isNaN(doseMcg)) return "0 units";
    
    // (dose in mcg) / ((mg * 1000) / (ml * 100 units))
    // Example: 5mg in 2ml (200 units). 5000mcg / 200 units = 25mcg per unit.
    // 250mcg dose / 25mcg per unit = 10 units.
    const mcgPerUnit = (mg * 1000) / (ml * 100);
    const units = doseMcg / mcgPerUnit;
    
    return `${units.toFixed(1)} units on a standard U-100 syringe`;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="min-h-screen pt-[68px]">
        <div className="mx-auto max-w-[1160px] px-5 py-24 pb-20 md:px-12">
          
          {/* Breadcrumb */}
          <div className="mb-9 text-[11px] text-muted-foreground">
            <Link to="/" className="font-semibold text-gold hover:underline">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/shop" className="font-semibold text-gold hover:underline">Shop</Link>
            <span className="mx-2">/</span>
            <Link to={`/shop?cat=${product.cat}`} className="font-semibold text-gold hover:underline capitalize">{product.cat}</Link>
            <span className="mx-2">/</span>
            <span>{product.name}</span>
          </div>
          
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
            
            {/* Left: Gallery */}
            <div className="lg:sticky lg:top-[90px]">
              <div className="relative mb-3.5 flex h-[380px] items-center justify-center overflow-hidden rounded-[6px] border border-border bg-gradient-to-br from-[#111] to-[#180F00]">
                <div className="absolute bottom-0 left-1/2 h-[140px] w-[140px] -translate-x-1/2 bg-[radial-gradient(circle,hsla(var(--gold)/0.12)_0%,transparent_70%)]" />
                
                {product.badge && (
                  <div className={`absolute left-3 top-3 z-20 rounded-[3px] px-2.5 py-1 text-[8px] font-extrabold uppercase tracking-[1.5px] ${product.badgeClass}`}>
                    {product.badge}
                  </div>
                )}
                
                {product.image ? (
                  <img src={product.image} alt={product.name} className="z-10 h-[90%] object-contain drop-shadow-2xl" />
                ) : (
                  <div className="flex flex-col items-center z-10">
                    <div className="h-[20px] w-[52px] rounded-t-[3px] bg-gold" />
                    <div className="relative h-[166px] w-[68px] overflow-hidden rounded-b-[34px] rounded-t-[4px] border border-gold/40 bg-gradient-to-b from-gold/20 via-gold/5 to-gold/12 shadow-[0_0_40px_rgba(201,168,76,0.1)]">
                      <div className="absolute left-[30%] top-0 h-full w-[17%] bg-white/5" />
                      <div className="absolute bottom-0 left-[3px] right-[3px] h-[63%] rounded-b-[31px] rounded-t-[2px] bg-gradient-to-b from-gold/28 to-gold/55" />
                      <div className="absolute left-1/2 top-[40%] w-[90%] -translate-x-1/2 -translate-y-1/2 text-center">
                        <div className="mb-0.5 font-display text-[7px] font-bold uppercase tracking-[2px] text-gold">Aztec Vitalis</div>
                        <div className="font-mono text-[11px] text-foreground/60">{product.name}</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            {/* Right: Info */}
            <div>
              <div className="mb-2 text-[9px] font-bold uppercase tracking-[2.5px] text-gold">{product.cat}</div>
              <h1 className="mb-2 font-display text-[clamp(26px,3vw,36px)] font-black leading-[1.1] text-foreground">{product.name}</h1>
              <p className="mb-4.5 text-[15px] font-light text-muted-foreground">{product.subtitle}</p>
              
              <div className="mb-5 flex items-center gap-2.5 border-b border-border pb-5">
                <div className="flex gap-px text-[13px] text-gold">
                  <Star className="fill-current h-3.5 w-3.5" /><Star className="fill-current h-3.5 w-3.5" /><Star className="fill-current h-3.5 w-3.5" /><Star className="fill-current h-3.5 w-3.5" /><Star className="fill-current h-3.5 w-3.5" />
                </div>
                <span className="font-mono text-[13px] text-gold">{product.rating}</span>
                <span className="text-[12px] text-muted-foreground">({product.reviews} reviews)</span>
              </div>
              
              <div className="mb-5 flex items-baseline gap-2.5">
                <div className="font-mono text-[34px] font-medium text-gold">R{product.price}</div>
                <div className="text-[11px] text-muted-foreground">/ {product.mg} vial</div>
              </div>
              
              <p className="mb-6 text-[14px] font-light leading-[1.88] text-muted-foreground">
                {product.desc}
              </p>
              
              <ul className="mb-6 list-none">
                {product.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-center gap-2.5 border-b border-border py-2 text-[13px] font-medium text-foreground before:text-[7px] before:text-gold before:content-['◆']">
                    {benefit}
                  </li>
                ))}
              </ul>
              
              <div className="mb-5.5">
                <div className="mb-2.5 text-[10px] font-bold uppercase tracking-[1.5px] text-muted-foreground">Select Size</div>
                <div className="flex gap-2">
                  <button className="rounded-[3px] border border-gold bg-gold-soft px-4.5 py-2 font-mono text-[12px] text-gold transition-colors">
                    {product.mg}
                  </button>
                  {/* Additional mock sizes could go here */}
                </div>
              </div>
              
              <div className="mb-5.5 flex items-center gap-3.5">
                <div className="flex items-center overflow-hidden rounded-[3px] border border-border">
                  <button onClick={() => handleQtyChange(-1)} className="flex h-[38px] w-[38px] items-center justify-center bg-card text-[17px] text-foreground transition-colors hover:bg-gold-soft hover:text-gold">
                    <Minus className="h-4 w-4" />
                  </button>
                  <div className="border-x border-border px-4.5 font-mono text-[14px] leading-[38px] text-foreground">
                    {qty}
                  </div>
                  <button onClick={() => handleQtyChange(1)} className="flex h-[38px] w-[38px] items-center justify-center bg-card text-[17px] text-foreground transition-colors hover:bg-gold-soft hover:text-gold">
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
              
              <div className="mb-5.5 flex flex-col gap-2.5 sm:flex-row">
                <button 
                  onClick={() => addToCart({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    quantity: qty,
                    image: product.image,
                    size: product.mg
                  })}
                  className="flex-1 rounded-[3px] bg-gold p-3.5 text-[11px] font-extrabold uppercase tracking-[2px] text-black transition-all duration-250 hover:-translate-y-[2px] hover:bg-gold-hover hover:shadow-[0_8px_28px_rgba(201,168,76,0.4)]"
                >
                  Add to Cart - R{(product.price * qty).toLocaleString()}
                </button>
                <button className="flex h-[46px] w-[46px] items-center justify-center rounded-[3px] border border-border bg-transparent text-[17px] text-muted-foreground transition-colors hover:border-gold hover:text-gold">
                  <Heart className="h-5 w-5" />
                </button>
              </div>
              
              <div className="mb-5.5 flex gap-3.5 rounded-[6px] border border-border bg-card p-3.5">
                <div className="flex items-center gap-1.5 text-[10px] font-semibold text-muted-foreground">
                  <Shield className="h-[13px] w-[13px] text-gold" /> Guarantee
                </div>
                <div className="flex items-center gap-1.5 text-[10px] font-semibold text-muted-foreground">
                  <FlaskConical className="h-[13px] w-[13px] text-gold" /> Tested
                </div>
                <div className="flex items-center gap-1.5 text-[10px] font-semibold text-muted-foreground">
                  <Truck className="h-[13px] w-[13px] text-gold" /> Dispatch
                </div>
              </div>
              
              {/* Tabs */}
              <div className="mt-14 mb-7 flex flex-wrap border-b border-border">
                <button 
                  className={`-mb-px border-b-2 px-5.5 py-3.5 text-[11px] font-bold uppercase tracking-[1.5px] transition-colors ${activeTab === 'how-it-works' ? 'border-gold text-gold' : 'border-transparent text-muted-foreground hover:border-gold hover:text-gold'}`}
                  onClick={() => setActiveTab('how-it-works')}
                >
                  How It Works
                </button>
                <button 
                  className={`-mb-px border-b-2 px-5.5 py-3.5 text-[11px] font-bold uppercase tracking-[1.5px] transition-colors ${activeTab === 'ingredients' ? 'border-gold text-gold' : 'border-transparent text-muted-foreground hover:border-gold hover:text-gold'}`}
                  onClick={() => setActiveTab('ingredients')}
                >
                  Ingredients & Dosage
                </button>
                <button 
                  className={`-mb-px border-b-2 px-5.5 py-3.5 text-[11px] font-bold uppercase tracking-[1.5px] transition-colors ${activeTab === 'science' ? 'border-gold text-gold' : 'border-transparent text-muted-foreground hover:border-gold hover:text-gold'}`}
                  onClick={() => setActiveTab('science')}
                >
                  Science & CoA
                </button>
                <button 
                  className={`-mb-px border-b-2 px-5.5 py-3.5 text-[11px] font-bold uppercase tracking-[1.5px] transition-colors ${activeTab === 'reviews' ? 'border-gold text-gold' : 'border-transparent text-muted-foreground hover:border-gold hover:text-gold'}`}
                  onClick={() => setActiveTab('reviews')}
                >
                  Reviews ({product.reviews})
                </button>
              </div>
              
              <div className="min-h-[150px]">
                {activeTab === 'how-it-works' && (
                  <div className="animate-in fade-in slide-in-from-bottom-2">
                    <p className="mb-3.5 text-[14px] font-light leading-[1.88] text-muted-foreground">
                      {product.longDesc}
                    </p>
                    <p className="mb-3.5 text-[14px] font-light leading-[1.88] text-muted-foreground">
                      <strong className="text-gold font-semibold">Usage:</strong> {product.usage}
                    </p>
                    
                    <div className="mt-5.5 rounded-[6px] border border-gold-line bg-card p-6">
                      <h4 className="mb-4.5 font-display text-[15px] font-bold text-gold">Reconstitution Calculator</h4>
                      <div className="mb-3.5 grid grid-cols-2 gap-3.5">
                        <div>
                          <label className="mb-1.5 block text-[9px] font-bold uppercase tracking-[1.5px] text-muted-foreground">Bacteriostatic Water (ml)</label>
                          <input 
                            type="number" 
                            value={reconWater}
                            onChange={(e) => setReconWater(e.target.value)}
                            className="w-full rounded-[3px] border border-border bg-white/5 px-3.5 py-2.5 font-mono text-[14px] text-foreground outline-none transition-colors focus:border-gold" 
                          />
                        </div>
                        <div>
                          <label className="mb-1.5 block text-[9px] font-bold uppercase tracking-[1.5px] text-muted-foreground">Desired Dose (mcg)</label>
                          <input 
                            type="number" 
                            value={reconDose}
                            onChange={(e) => setReconDose(e.target.value)}
                            className="w-full rounded-[3px] border border-border bg-white/5 px-3.5 py-2.5 font-mono text-[14px] text-foreground outline-none transition-colors focus:border-gold" 
                          />
                        </div>
                      </div>
                      <div className="mt-2.5 rounded-[3px] border border-gold-line bg-gold-soft p-3 font-mono text-[13px] text-gold">
                        Pull to: {calculateRecon()}
                      </div>
                    </div>
                  </div>
                )}
                
                {activeTab === 'ingredients' && (
                  <div className="animate-in fade-in slide-in-from-bottom-2">
                    <p className="mb-3.5 text-[14px] font-light leading-[1.88] text-muted-foreground">
                      <strong className="text-gold font-semibold">Composition:</strong> {product.ingredients}
                    </p>
                    <p className="mb-3.5 text-[14px] font-light leading-[1.88] text-muted-foreground">
                      All compounds are lyophilised for maximum stability. No fillers, no additives.
                    </p>
                  </div>
                )}

                {activeTab === 'science' && (
                  <div className="animate-in fade-in slide-in-from-bottom-2">
                    <p className="mb-3.5 text-[14px] font-light leading-[1.88] text-muted-foreground">
                      {product.science}
                    </p>
                    <p className="mb-3.5 text-[14px] font-light leading-[1.88] text-muted-foreground">
                      Certificate of Analysis available. <Link to="/lab-reports" className="text-gold hover:underline">View Lab Reports →</Link>
                    </p>
                  </div>
                )}
                
                {activeTab === 'reviews' && (
                  <div className="animate-in fade-in slide-in-from-bottom-2">
                    <p className="mb-3.5 text-[14px] font-light leading-[1.88] text-muted-foreground">
                      <strong className="text-gold font-semibold">{product.rating} / 5.0</strong> - {product.reviews} verified purchases
                    </p>
                  </div>
                )}
              </div>
              
            </div>
          </div>
          
        </div>
      </main>

      <Footer />
    </div>
  );
}
