import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Twitter, Flame } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-primary/15 bg-card/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-4 md:px-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-primary text-primary-foreground">
              <Flame className="h-5 w-5" />
            </span>
            <span className="font-display text-xl font-extrabold text-primary text-glow">
              MOMO <span className="text-accent">DA THEKA</span>
            </span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Hot, fresh & desi-style momos straight from the streets to your plate.
          </p>
        </div>
        <div>
          <h4 className="mb-3 font-display text-sm font-bold uppercase tracking-wider text-primary">Explore</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-primary">Home</Link></li>
            <li><Link to="/menu" className="hover:text-primary">Menu</Link></li>
            <li><Link to="/about" className="hover:text-primary">About</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-display text-sm font-bold uppercase tracking-wider text-primary">Visit</h4>
          <p className="text-sm text-muted-foreground">Stall #7, Sector 14 Market<br />Open daily · 4 PM – 11 PM</p>
          <p className="mt-2 text-sm text-primary">+91 98765 43210</p>
        </div>
        <div>
          <h4 className="mb-3 font-display text-sm font-bold uppercase tracking-wider text-primary">Follow</h4>
          <div className="flex gap-3">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a key={i} href="#" className="grid h-10 w-10 place-items-center rounded-full bg-secondary text-primary transition hover:bg-primary hover:text-primary-foreground">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-primary/10 py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Momo Da Theka — Made with 🌶️ & love.
      </div>
    </footer>
  );
}