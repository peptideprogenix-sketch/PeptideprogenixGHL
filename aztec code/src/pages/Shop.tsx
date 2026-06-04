import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useState } from "react";
import { useCart } from "@/contexts/CartContext";
import { Star } from "lucide-react";
import { Link } from "react-router-dom";

import { products } from "@/data/products";

const categories = [
  { id: "all", label: "All", count: 24 },
  { id: "recovery", label: "Recovery", count: 6 },
  { id: "performance", label: "Performance", count: 5 },
  { id: "cognitive", label: "Cognitive", count: 4 },
  { id: "anti-aging", label: "Anti-Aging", count: 4 },
  { id: "fat-burning", label: "Fat Burning", count: 3 },
  { id: "vitality", label: "Vitality", count: 2 },
];

const Shop = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const { addToCart } = useCart();

  const filteredProducts =
    activeFilter === "all"
      ? products
      : products.filter((p) => p.cat === activeFilter);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-[68px]">
        {/* Page Hero */}
        <div className="relative overflow-hidden border-b border-border bg-gradient-to-br from-[#0D0A00] to-[#0C0C0C] px-5 py-20 text-center md:py-36">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_70%_at_50%_110%,rgba(201,168,76,0.07)_0%,transparent_60%)]" />
          <div 
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: "repeating-linear-gradient(0deg, var(--gold) 0, var(--gold) 1px, transparent 1px, transparent 32px), repeating-linear-gradient(90deg, var(--gold) 0, var(--gold) 1px, transparent 1px, transparent 32px)"
            }}
          />
          <div className="relative mx-auto max-w-[680px]">
            <div className="mb-4 inline-flex items-center justify-center gap-2.5 text-[10px] font-bold uppercase tracking-[3.5px] text-gold">
              <span className="h-[1px] w-5 bg-gold/60" />
              The Arsenal
              <span className="h-[1px] w-5 bg-gold/60" />
            </div>
            <h1 className="mb-3.5 font-display text-[clamp(30px,4vw,50px)] font-black leading-[1.1] text-foreground">
              Premium <span className="text-gold">Peptide</span> Compounds
            </h1>
            <p className="text-[15px] font-light leading-[1.85] text-muted-foreground">
              Pharmaceutical-grade peptides synthesised to 99.9%+ purity. Every vial tested, verified, and dispatched within 48 hours.
            </p>
          </div>
        </div>

        {/* Shop Content */}
        <div className="mx-auto max-w-[1160px] px-5 py-14 md:px-12">
          {/* Protocol Banner */}
          <div className="mb-11 flex flex-col items-center justify-between gap-6 rounded-md border border-gold/25 border-l-[3px] border-l-gold bg-gradient-to-br from-[#1A1500] to-[#0D0A00] p-7 md:flex-row md:p-9">
            <div>
              <h3 className="mb-1.5 flex items-center gap-2.5 font-display text-xl font-bold text-foreground">
                <img src="https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69ee0abd717d5dd4e1173b46.png" alt="Warrior Bundle" className="h-6 w-6 object-contain" />
                Warrior Performance Bundle
              </h3>
              <p className="text-[13px] text-muted-foreground">
                Our most popular protocol stack - designed for total human optimisation.
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {["BPC-157", "TB-500", "Ipamorelin", "Semax", "Save 20%"].map((tag) => (
                  <span key={tag} className="rounded-full border border-gold/30 bg-gold/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[1.5px] text-gold">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <button className="whitespace-nowrap rounded-[3px] bg-gold px-8 py-3.5 text-[11px] font-extrabold uppercase tracking-[2px] text-black transition-all hover:-translate-y-0.5 hover:bg-gold-hover hover:shadow-[0_8px_28px_rgba(201,168,76,0.45)]">
              Build Your Stack →
            </button>
          </div>

          {/* Filters */}
          <div className="mb-9 flex flex-wrap gap-2 border-b border-border pb-4.5">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveFilter(cat.id)}
                className={`rounded-[3px] border px-4.5 py-2 text-[10px] font-bold uppercase tracking-[1.5px] transition-colors ${
                  activeFilter === cat.id
                    ? "border-gold bg-gold text-black"
                    : "border-border bg-transparent text-muted-foreground hover:border-gold hover:bg-gold hover:text-black"
                }`}
              >
                {cat.label} ({cat.count})
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className="group overflow-hidden rounded-md border border-border bg-card transition-all hover:-translate-y-1 hover:border-gold/30 hover:shadow-[0_16px_40px_rgba(0,0,0,0.5)]"
              >
                <div className="relative flex h-[172px] items-center justify-center overflow-hidden border-b border-border bg-gradient-to-br from-[#111] to-[#180F00]">
                  <div className="absolute bottom-0 left-1/2 h-20 w-20 -translate-x-1/2 bg-[radial-gradient(circle,rgba(201,168,76,0.15)_0%,transparent_70%)]" />
                  
                  {/* Vial Graphic / Image */}
                  {product.image ? (
                    <img src={product.image} alt={product.name} className="relative z-10 h-[140px] w-auto object-contain drop-shadow-2xl" />
                  ) : (
                    <div className="flex flex-col items-center relative z-10">
                      <div className="h-[11px] w-[26px] rounded-t-sm bg-gold" />
                      <div className="relative h-[86px] w-[34px] overflow-hidden rounded-b-[17px] rounded-t-[3px] border border-gold/40 bg-gradient-to-b from-gold/20 via-gold/5 to-gold/10">
                        <div className="absolute left-[28%] top-0 h-full w-[14%] bg-white/5" />
                        <div className="absolute bottom-0 left-[2px] right-[2px] h-[58%] rounded-b-[15px] rounded-t-[1px] bg-gradient-to-b from-gold/30 to-gold/55" />
                      </div>
                    </div>
                  )}

                  {product.badge && (
                    <span className={`absolute left-2.5 top-2.5 rounded-[3px] px-2.5 py-1 text-[8px] font-extrabold uppercase tracking-[1.5px] ${product.badgeClass}`}>
                      {product.badge}
                    </span>
                  )}
                </div>

                <div className="p-4.5">
                  <div className="mb-1 text-[9px] font-bold uppercase tracking-[2.5px] text-gold/80">
                    {product.cat}
                  </div>
                  <h3 className="mb-0.5 font-display text-[15px] font-bold leading-tight text-foreground">
                    {product.name}
                  </h3>
                  <p className="mb-3 text-[11px] text-muted-foreground">
                    {product.subtitle}
                  </p>
                  
                  <div className="mb-3.5 flex items-center gap-1.5">
                    <div className="flex text-[11px] text-gold">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-current" />
                      ))}
                    </div>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {product.rating} ({product.reviews})
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="font-mono text-[17px] font-medium text-gold">
                      R {product.price} <span className="text-[9px] text-muted-foreground">/{product.mg}</span>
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
                      className="rounded-[3px] bg-gold px-4 py-2 text-[10px] font-extrabold uppercase tracking-[1.5px] text-black transition-all hover:bg-gold-hover hover:shadow-[0_4px_16px_rgba(201,168,76,0.4)]"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Shop;
