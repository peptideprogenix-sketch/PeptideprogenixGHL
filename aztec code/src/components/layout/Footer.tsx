import { Link } from "react-router-dom";
import { Activity } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="border-t border-border bg-secondary pb-7 pt-16 px-5 md:px-12">
      <div className="mx-auto max-w-[1160px]">
        <div className="mb-12 grid grid-cols-1 gap-12 md:grid-cols-5 md:gap-12">
          <div className="md:col-span-2">
            <div className="mb-4 flex items-center gap-2.5">
              <img src="https://assets.cdn.filesafe.space/YfNS6RFLixo4nzjkl2DW/media/69edfc2f05d4199001af3710.png" alt="Aztec Vitalis" className="h-9 w-auto" />
            </div>
            <p className="mt-3.5 max-w-[260px] text-[13px] font-light leading-[1.8] text-muted-foreground">
              Pharmaceutical-grade peptides. Ancient wisdom. Modern precision.
            </p>
          </div>
          
          <div>
            <h4 className="mb-4.5 text-[10px] font-extrabold uppercase tracking-[2.5px] text-gold">
              Shop
            </h4>
            <ul className="space-y-2.5">
              <li><Link to="/shop" className="text-[13px] font-light text-muted-foreground transition-colors hover:text-gold">All Products</Link></li>
              <li><Link to="/shop?cat=recovery" className="text-[13px] font-light text-muted-foreground transition-colors hover:text-gold">Recovery</Link></li>
              <li><Link to="/shop?cat=performance" className="text-[13px] font-light text-muted-foreground transition-colors hover:text-gold">Performance</Link></li>
              <li><Link to="/shop?cat=cognitive" className="text-[13px] font-light text-muted-foreground transition-colors hover:text-gold">Cognitive</Link></li>
              <li><Link to="/shop?cat=anti-aging" className="text-[13px] font-light text-muted-foreground transition-colors hover:text-gold">Anti-Aging</Link></li>
              <li><Link to="/shop?cat=fat-burning" className="text-[13px] font-light text-muted-foreground transition-colors hover:text-gold">Fat Burning</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="mb-4.5 text-[10px] font-extrabold uppercase tracking-[2.5px] text-gold">
              Company
            </h4>
            <ul className="space-y-2.5">
              <li><Link to="/about" className="text-[13px] font-light text-muted-foreground transition-colors hover:text-gold">About Us</Link></li>
              <li><Link to="/science" className="text-[13px] font-light text-muted-foreground transition-colors hover:text-gold">The Science</Link></li>
              <li><Link to="/lab-reports" className="text-[13px] font-light text-muted-foreground transition-colors hover:text-gold">Lab Reports</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="mb-4.5 text-[10px] font-extrabold uppercase tracking-[2.5px] text-gold">
              Support
            </h4>
            <ul className="space-y-2.5">
              <li><Link to="/faq" className="text-[13px] font-light text-muted-foreground transition-colors hover:text-gold">FAQ</Link></li>
              <li><Link to="/contact" className="text-[13px] font-light text-muted-foreground transition-colors hover:text-gold">Contact</Link></li>
              <li><Link to="/privacy" className="text-[13px] font-light text-muted-foreground transition-colors hover:text-gold">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col items-center justify-between border-t border-border pt-6 md:flex-row">
          <div className="mb-4 text-[11px] text-muted-foreground md:mb-0">
            &copy; {new Date().getFullYear()} Aztec Vitalis. For research purposes only.
          </div>
          <div className="flex gap-1.5">
            <span className="rounded-[3px] border border-border bg-white/5 px-2.5 py-1 text-[9px] font-bold tracking-[0.5px] text-muted-foreground">VISA</span>
            <span className="rounded-[3px] border border-border bg-white/5 px-2.5 py-1 text-[9px] font-bold tracking-[0.5px] text-muted-foreground">MASTERCARD</span>
            <span className="rounded-[3px] border border-border bg-white/5 px-2.5 py-1 text-[9px] font-bold tracking-[0.5px] text-muted-foreground">EFT</span>
            <span className="rounded-[3px] border border-border bg-white/5 px-2.5 py-1 text-[9px] font-bold tracking-[0.5px] text-muted-foreground">OZOW</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
