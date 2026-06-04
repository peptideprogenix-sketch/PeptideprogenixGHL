import { Link, useLocation } from "react-router-dom";
import { ShoppingCart, Menu, X, Activity } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/contexts/CartContext";

export const Navbar = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cartCount, setIsCartOpen } = useCart();

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Science", path: "/science" },
    { name: "Lab Reports", path: "/lab-reports" },
    { name: "About", path: "/about" },
    { name: "FAQ", path: "/faq" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex h-[68px] items-center justify-between gap-4 border-b border-border bg-background/95 px-5 backdrop-blur-xl md:px-12">
        <Link to="/" className="flex shrink-0 items-center gap-2.5 pr-4 xl:pr-8">
          <img src="https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69edfc2f05d4199001af3710.png" alt="Aztec Vitalis" className="h-9 w-auto" />
        </Link>
        
        <ul className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                className={`text-[11px] font-semibold uppercase tracking-[2px] transition-colors duration-200 ${
                  isActive(link.path)
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <button 
            className="relative p-2 text-muted-foreground transition-colors hover:text-gold"
            onClick={() => setIsCartOpen(true)}
          >
            <ShoppingCart className="h-5 w-5" />
            <span className="absolute right-1 top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-gold text-[8px] font-extrabold text-black">
              {cartCount}
            </span>
          </button>
          
          <Link
            to="/shop"
            className="hidden rounded-[3px] bg-gold px-5 py-2.5 text-[10px] font-extrabold uppercase tracking-[2px] text-black shadow-[0_4px_20px_transparent] transition-all duration-200 hover:-translate-y-[1px] hover:bg-gold-hover hover:shadow-gold/40 md:block"
          >
            Shop Now
          </Link>
          
          <button 
            className="p-1 text-foreground md:hidden"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div 
        className={`fixed inset-0 z-[999] flex flex-col items-center justify-center gap-7 bg-background transition-all duration-300 ${
          mobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <button 
          className="absolute right-5 top-5 p-2 text-foreground"
          onClick={() => setMobileMenuOpen(false)}
        >
          <X className="h-7 w-7" />
        </button>
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            onClick={() => setMobileMenuOpen(false)}
            className={`font-display text-2xl font-bold tracking-wide transition-colors hover:text-gold ${
              isActive(link.path) ? "text-gold" : "text-foreground"
            }`}
          >
            {link.name}
          </Link>
        ))}
      </div>
    </>
  );
};
