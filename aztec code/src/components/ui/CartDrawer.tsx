import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useCart } from "@/contexts/CartContext";
import { Link, useNavigate } from "react-router-dom";
import { Minus, Plus, Trash2 } from "lucide-react";

export const CartDrawer = () => {
  const { items, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, cartTotal } = useCart();
  const navigate = useNavigate();

  return (
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
      <SheetContent className="w-full sm:max-w-lg bg-card border-l border-border flex flex-col">
        <SheetHeader className="text-left border-b border-border pb-4">
          <SheetTitle className="font-display text-2xl font-bold text-foreground">Your Arsenal</SheetTitle>
        </SheetHeader>
        
        <div className="flex-1 overflow-y-auto py-6 pr-2">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
              <p>Your cart is empty.</p>
              <button 
                className="mt-6 rounded-[3px] border border-gold-line bg-transparent px-8 py-3 text-[11px] font-bold uppercase tracking-[2px] text-gold transition-all hover:-translate-y-0.5 hover:border-gold hover:bg-gold-soft"
                onClick={() => setIsCartOpen(false)}
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map(item => (
                <div key={item.id} className="flex gap-4 items-center border-b border-border pb-6">
                  {item.image ? (
                    <img src={item.image} alt={item.name} className="w-16 h-16 object-contain bg-background rounded-md border border-border p-1" />
                  ) : (
                    <div className="w-16 h-16 bg-background rounded-md border border-border flex items-center justify-center">
                      <span className="text-xs text-muted-foreground">No image</span>
                    </div>
                  )}
                  <div className="flex-1">
                    <h4 className="font-bold text-foreground">{item.name}</h4>
                    <p className="text-[11px] text-muted-foreground uppercase tracking-widest mt-1">{item.size}</p>
                    <div className="flex items-center gap-3 mt-3">
                      <div className="flex items-center border border-border rounded-[3px] overflow-hidden bg-background">
                        <button 
                          className="p-1.5 hover:bg-gold-soft hover:text-gold transition-colors text-muted-foreground" 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-[13px] font-mono text-foreground border-x border-border">{item.quantity}</span>
                        <button 
                          className="p-1.5 hover:bg-gold-soft hover:text-gold transition-colors text-muted-foreground" 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)} 
                        className="text-muted-foreground hover:text-destructive transition-colors p-1.5"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="font-mono text-gold font-medium text-lg">
                    R{(item.price * item.quantity).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        
        {items.length > 0 && (
          <div className="pt-6 border-t border-border mt-auto">
            <div className="flex justify-between items-end mb-6">
              <span className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Subtotal</span>
              <span className="font-mono text-3xl text-gold font-medium">R{cartTotal.toLocaleString()}</span>
            </div>
            <Link 
              to="/checkout"
              onClick={() => setIsCartOpen(false)}
              className="flex w-full items-center justify-center rounded-[3px] bg-gold px-8 py-4 text-[12px] font-extrabold uppercase tracking-[2px] text-black transition-all hover:-translate-y-0.5 hover:bg-gold-hover hover:shadow-[0_8px_28px_rgba(201,168,76,0.45)]"
            >
              Proceed to Checkout
            </Link>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};
