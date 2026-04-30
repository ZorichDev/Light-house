import { useState } from "react";
import { ProductCard } from "@/components/ProductCard.jsx";
import { products, categories } from "@/data/products.js";

export default function ProductsPage() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? products : products.filter((p) => p.category === active);

  return (
    <>
      <section className="relative bg-gradient-hero text-primary-foreground py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-15" />
        <div className="absolute top-12 right-10 h-3 w-3 rounded-full bg-accent animate-flicker" />
        <div className="absolute bottom-16 left-20 h-4 w-4 rounded-full bg-accent/70 animate-glow" />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-10">
          <span className="text-xs font-bold tracking-[0.25em] uppercase text-accent animate-fade-up">Catalog</span>
          <h1 className="mt-3 font-display font-bold text-5xl md:text-7xl animate-fade-up delay-100">Our Products</h1>
          <p className="mt-5 text-lg opacity-85 max-w-2xl animate-fade-up delay-200">
            Explore our wide range of modern, energy-efficient light fittings — designed for every kind of space.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-background">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium border transition-all ${
                  active === c
                    ? "bg-primary text-primary-foreground border-primary shadow-glow"
                    : "bg-card text-foreground border-border hover:border-primary"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center py-16 text-muted-foreground">No products found in this category.</p>
          )}
        </div>
      </section>
    </>
  );
}
