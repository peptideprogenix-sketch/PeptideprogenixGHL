import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useCart } from "@/contexts/CartContext";
import { Link } from "react-router-dom";
import { Shield, Lock } from "lucide-react";

export default function Checkout() {
  const { items, cartTotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <main className="flex-1 flex flex-col items-center justify-center pt-[68px]">
          <h1 className="font-display text-3xl font-bold text-foreground mb-4">Your Cart is Empty</h1>
          <Link to="/shop" className="rounded-[3px] bg-gold px-8 py-3 text-[11px] font-extrabold uppercase tracking-[2px] text-black hover:bg-gold-hover transition-colors">
            Return to Shop
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-[68px]">
        <div className="mx-auto max-w-[1160px] px-5 py-16 md:px-12">
          <div className="mb-12">
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">Secure Checkout</h1>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Lock className="w-4 h-4 text-gold" />
              <span>256-bit SSL Encrypted Payment</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Checkout Form Placeholder */}
            <div className="lg:col-span-7 space-y-8">
              <div className="bg-card border border-border rounded-[6px] p-6 md:p-8">
                <h2 className="font-display text-xl font-bold text-foreground mb-6">Payment Gateway Integration</h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  This is where your external payment provider (Stripe, PayPal, or Lemon Squeezy) will be embedded. 
                  Please provide your specific payment link or embed code, and we will integrate it directly into this secure flow.
                </p>
                
                <div className="p-6 border border-dashed border-gold-line bg-gold-soft rounded-[3px] text-center">
                  <p className="text-gold font-mono text-sm">Awaiting Payment Provider Link</p>
                </div>
              </div>
            </div>

            {/* Right Column: Order Summary */}
            <div className="lg:col-span-5">
              <div className="bg-card border border-border rounded-[6px] p-6 md:p-8 sticky top-[100px]">
                <h2 className="font-display text-xl font-bold text-foreground mb-6">Order Summary</h2>
                
                <div className="space-y-4 mb-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between items-center">
                      <div className="flex items-center gap-4">
                        <div className="relative">
                          {item.image ? (
                            <img src={item.image} alt={item.name} className="w-12 h-12 object-contain bg-background rounded border border-border p-1" />
                          ) : (
                            <div className="w-12 h-12 bg-background rounded border border-border" />
                          )}
                          <span className="absolute -top-2 -right-2 w-5 h-5 bg-gold text-black rounded-full text-[10px] font-bold flex items-center justify-center">
                            {item.quantity}
                          </span>
                        </div>
                        <div>
                          <p className="font-bold text-sm text-foreground">{item.name}</p>
                          <p className="text-[10px] text-muted-foreground uppercase tracking-widest">{item.size}</p>
                        </div>
                      </div>
                      <p className="font-mono text-sm text-gold">R{(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border pt-4 space-y-3 mb-6">
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Subtotal</span>
                    <span className="font-mono">R{cartTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Shipping</span>
                    <span>Calculated at next step</span>
                  </div>
                </div>

                <div className="border-t border-border pt-4 mb-8">
                  <div className="flex justify-between items-end">
                    <span className="font-bold text-foreground">Total</span>
                    <span className="font-mono text-2xl font-bold text-gold">R{cartTotal.toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 justify-center text-xs text-muted-foreground bg-background py-3 rounded border border-border">
                  <Shield className="w-4 h-4 text-gold" />
                  <span>100% Secure & Verified</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
