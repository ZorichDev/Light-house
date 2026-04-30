import { Link } from "react-router-dom";
import { MapPin, Phone, MessageCircle, Mail, Instagram, Facebook } from "lucide-react";
import logo from "@/assets/vinsom-logo.jpeg";
import { whatsappLink, DEFAULT_ORDER_TEMPLATE } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="relative bg-primary text-primary-foreground overflow-hidden">
      <div className="absolute inset-0 dot-grid opacity-20" />
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-accent/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-10 pt-20 pb-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <img src={logo} alt="Vinsom" className="h-12 w-12 rounded-lg object-cover" />
              <div>
                <div className="font-display font-bold text-xl">Vinsom</div>
                <div className="text-[10px] uppercase tracking-[0.2em] opacity-70">Concepts Ltd</div>
              </div>
            </div>
            <p className="text-sm opacity-80 leading-relaxed">
              Premium light fittings and interior design solutions to transform your space with style and efficiency.
            </p>
            <div className="flex gap-3 mt-5">
              <a href="#" className="p-2 rounded-full bg-primary-foreground/10 hover:bg-accent transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 rounded-full bg-primary-foreground/10 hover:bg-accent transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-5 text-sm uppercase tracking-wider opacity-90">Quick Links</h4>
            <ul className="space-y-3 text-sm opacity-80">
              <li><Link to="/" className="hover:text-accent transition-colors">Home</Link></li>
              <li><Link to="/products" className="hover:text-accent transition-colors">Products</Link></li>
              <li><Link to="/interiors" className="hover:text-accent transition-colors">Interiors</Link></li>
              <li><Link to="/about" className="hover:text-accent transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-5 text-sm uppercase tracking-wider opacity-90">Categories</h4>
            <ul className="space-y-3 text-sm opacity-80">
              <li>Ceiling Lights</li>
              <li>Chandeliers</li>
              <li>Wall Lights</li>
              <li>Outdoor Lights</li>
              <li>Interior Design</li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-5 text-sm uppercase tracking-wider opacity-90">Contact</h4>
            <ul className="space-y-3 text-sm opacity-90">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-accent" /> Lagos, Nigeria
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 mt-0.5 shrink-0 text-accent" /> +234 XXX XXX XXXX
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 mt-0.5 shrink-0 text-accent" /> info@vinsomconcepts.com
              </li>
              <li>
                <a
                  href={whatsappLink(DEFAULT_ORDER_TEMPLATE)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 mt-2 px-4 py-2 rounded-full bg-whatsapp text-whatsapp-foreground text-xs font-semibold hover:scale-105 transition-transform"
                >
                  <MessageCircle className="h-3.5 w-3.5" /> Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-primary-foreground/15 flex flex-col md:flex-row justify-between items-center gap-3 text-xs opacity-70">
          <p>© 2026 Vinsom Concepts Ltd. All rights reserved.</p>
          <p>Lighting & Interiors • Made in Nigeria</p>
        </div>
      </div>
    </footer>
  );
}
