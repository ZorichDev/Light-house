import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle, Sparkles, Truck, ShieldCheck, Headphones, Lightbulb, Star } from "lucide-react";
import heroImg from "@/assets/hero-lighting.jpg";
import { ProductCard } from "@/components/ProductCard.jsx";
import { products } from "@/data/products.js";
import { whatsappLink, DEFAULT_ORDER_TEMPLATE } from "@/lib/whatsapp.js";

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImg} alt="Luxurious lit interior" width={1920} height={1080} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-hero opacity-90" style={{ background: "linear-gradient(to right, oklch(0.42 0.28 268 / 0.95), oklch(0.42 0.28 268 / 0.80), oklch(0.42 0.28 268 / 0.40))" }} />
          <div className="absolute inset-0 dot-grid opacity-20" />
        </div>

        <div className="absolute top-24 right-[15%] h-3 w-3 rounded-full bg-accent shadow-warm animate-float" />
        <div className="absolute top-1/3 right-[8%] h-2 w-2 rounded-full bg-accent/80 animate-flicker delay-300" />
        <div className="absolute bottom-32 right-[25%] h-4 w-4 rounded-full bg-accent shadow-warm animate-glow delay-500" />

        <div className="relative mx-auto max-w-7xl px-5 lg:px-10 w-full text-primary-foreground py-28">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 backdrop-blur px-4 py-1.5 text-xs font-medium animate-fade-up">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              Lighting & Interior Design • Nigeria
            </span>

            <h1 className="mt-6 font-display font-bold text-5xl md:text-7xl lg:text-8xl leading-[0.95] animate-fade-up delay-100">
              Light Up <br />
              <span className="text-accent">Your Space</span> <br />
              <span className="opacity-90">in Style.</span>
            </h1>

            <p className="mt-7 text-lg md:text-xl opacity-85 max-w-xl animate-fade-up delay-200">
              Modern, durable and energy-efficient light fittings paired with stunning interior design — for homes, offices and businesses. Order instantly via WhatsApp.
            </p>

            <div className="mt-9 flex flex-wrap gap-3 animate-fade-up delay-300">
              <Link
                to="/products"
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-semibold text-accent-foreground shadow-warm transition-transform hover:scale-105"
              >
                Shop Now
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={whatsappLink(DEFAULT_ORDER_TEMPLATE)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-7 py-3.5 font-semibold text-whatsapp-foreground hover:scale-105 transition-transform"
              >
                <MessageCircle className="h-4 w-4" /> Order on WhatsApp
              </a>
            </div>

            <div className="mt-12 grid grid-cols-3 max-w-md gap-6 animate-fade-up delay-500">
              {[
                { v: "500+", l: "Happy Clients" },
                { v: "200+", l: "Products" },
                { v: "36", l: "States Served" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="font-display text-3xl font-bold text-accent">{s.v}</div>
                  <div className="text-xs uppercase tracking-wider opacity-70 mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <div className="max-w-2xl mb-16">
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-accent">Why Vinsom</span>
            <h2 className="mt-3 font-display font-bold text-4xl md:text-5xl text-foreground">
              Crafted for spaces<br />that <span className="text-gradient">deserve more.</span>
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Lightbulb, title: "Premium Quality", desc: "High-grade fittings built to last — tested for the Nigerian climate." },
              { icon: ShieldCheck, title: "Trusted Brand", desc: "Hundreds of homes and businesses lit by Vinsom across Nigeria." },
              { icon: Truck, title: "Nationwide Delivery", desc: "Fast, careful delivery to all 36 states. Lagos same-day available." },
              { icon: Headphones, title: "Instant Support", desc: "Talk to a real expert on WhatsApp — recommendations in minutes." },
            ].map((f, i) => (
              <div
                key={f.title}
                className="group p-7 rounded-2xl bg-card border border-border hover-lift animate-fade-up"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="h-14 w-14 rounded-xl bg-gradient-warm flex items-center justify-center text-accent-foreground shadow-warm group-hover:scale-110 transition-transform">
                  <f.icon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 font-display font-bold text-lg text-foreground">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-24 lg:py-32 bg-gradient-soft">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <span className="text-xs font-bold tracking-[0.25em] uppercase text-accent">Best Sellers</span>
              <h2 className="mt-3 font-display font-bold text-4xl md:text-5xl text-foreground">
                Our most loved<br />light fittings.
              </h2>
              <p className="mt-4 text-muted-foreground max-w-md">
                Discover the lighting solutions our customers can't stop talking about — designed to elevate every kind of space.
              </p>
            </div>
            <Link
              to="/products"
              className="group inline-flex items-center gap-2 self-start md:self-auto rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
            >
              View all products
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.slice(0, 6).map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 lg:py-32 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-15" />
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-accent/30 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-accent">Simple Process</span>
            <h2 className="mt-3 font-display font-bold text-4xl md:text-5xl">How to Order</h2>
            <p className="mt-4 opacity-80">Four simple steps from browsing to lighting up your space.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { n: "01", t: "Browse Products", d: "Explore our catalog of premium light fittings." },
              { n: "02", t: "Click WhatsApp", d: "Tap the WhatsApp button on any product." },
              { n: "03", t: "Send Details", d: "Share your order details and location." },
              { n: "04", t: "Receive & Enjoy", d: "Get fast delivery and light up your space." },
            ].map((step, i) => (
              <div key={step.n} className="relative animate-fade-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="p-7 rounded-2xl bg-white/5 border border-white/15 backdrop-blur h-full hover:bg-white/10 transition-colors">
                  <div className="font-display text-5xl font-bold text-accent">{step.n}</div>
                  <h3 className="mt-4 font-display font-bold text-xl">{step.t}</h3>
                  <p className="mt-2 text-sm opacity-80">{step.d}</p>
                </div>
                {i < 3 && (
                  <ArrowRight className="hidden lg:block absolute top-1/2 -right-4 h-6 w-6 text-accent -translate-y-1/2" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <div className="max-w-2xl mb-14">
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-accent">Testimonials</span>
            <h2 className="mt-3 font-display font-bold text-4xl md:text-5xl">What our<br />customers say.</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              { q: "Great quality lights and fast delivery. Highly recommend Vinsom for any project!", n: "Chinedu", l: "Lagos" },
              { q: "Affordable and exactly what I needed for my home. The WhatsApp ordering was so easy.", n: "Aisha", l: "Abuja" },
              { q: "They handled the lighting AND interior of my new office. Beyond satisfied with the result.", n: "Tomi", l: "Port Harcourt" },
            ].map((t, i) => (
              <figure
                key={t.n}
                className="p-8 rounded-2xl bg-card border border-border hover-lift animate-fade-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="flex gap-1 text-accent mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} className="h-4 w-4 fill-accent" />)}
                </div>
                <blockquote className="text-foreground leading-relaxed">"{t.q}"</blockquote>
                <figcaption className="mt-6 pt-4 border-t border-border flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-hero text-primary-foreground flex items-center justify-center font-bold">
                    {t.n[0]}
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-foreground">{t.n}</div>
                    <div className="text-xs text-muted-foreground">{t.l}</div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 lg:py-32 bg-gradient-soft">
        <div className="mx-auto max-w-5xl px-5 lg:px-10">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-hero p-10 md:p-16 text-primary-foreground shadow-elegant">
            <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-accent/40 blur-3xl animate-glow" />
            <div className="absolute inset-0 dot-grid opacity-15" />
            <div className="relative max-w-2xl">
              <h2 className="font-display font-bold text-4xl md:text-5xl leading-tight">
                Ready to light up<br />your space?
              </h2>
              <p className="mt-5 text-lg opacity-85">
                Chat with us now on WhatsApp and get the perfect lighting solution today — no waiting, no hassle.
              </p>
              <a
                href={whatsappLink(DEFAULT_ORDER_TEMPLATE)}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-whatsapp px-8 py-4 font-semibold text-whatsapp-foreground shadow-warm hover:scale-105 transition-transform"
              >
                <MessageCircle className="h-5 w-5" /> Start WhatsApp Order
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
