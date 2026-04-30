import { MessageCircle } from "lucide-react";
import { whatsappLink, productOrderMessage } from "@/lib/whatsapp";

export function ProductCard({ product, index = 0 }) {
  return (
    <article
      className="group relative bg-card rounded-2xl overflow-hidden border border-border hover-lift animate-fade-up"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={800}
          height={800}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur text-[10px] font-semibold uppercase tracking-wider text-primary">
          {product.category}
        </span>
        <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-bold">
          {product.price}
        </span>
      </div>

      <div className="p-5">
        <h3 className="font-display font-bold text-lg text-foreground mb-1.5 group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{product.description}</p>

        <div className="flex items-center gap-2">
          <a
            href={whatsappLink(productOrderMessage(product.name))}
            target="_blank"
            rel="noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp px-4 py-2.5 text-sm font-semibold text-whatsapp-foreground hover:scale-[1.02] transition-transform"
          >
            <MessageCircle className="h-4 w-4" /> Order
          </a>
          <button className="rounded-full border border-border px-4 py-2.5 text-sm font-medium text-foreground hover:bg-muted transition-colors">
            Details
          </button>
        </div>

        <div className="mt-3 pt-3 border-t border-border flex items-center gap-3 text-[11px] text-muted-foreground">
          <span className="flex items-center gap-1">✅ Instant WhatsApp reply</span>
          <span className="flex items-center gap-1">🚚 Nationwide</span>
        </div>
      </div>
    </article>
  );
}
