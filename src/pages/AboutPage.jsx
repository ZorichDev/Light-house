import { Link } from "react-router-dom";
import { Award, Heart, Target, Users, ArrowRight } from "lucide-react";
import bedroom from "@/assets/interior-bedroom.jpg";

export default function AboutPage() {
  return (
    <>
      <section className="relative bg-gradient-hero text-primary-foreground py-28 lg:py-36 overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-15" />
        <div className="absolute top-20 right-20 h-4 w-4 rounded-full bg-accent animate-glow" />
        <div className="absolute bottom-32 left-32 h-3 w-3 rounded-full bg-accent/70 animate-flicker" />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-10">
          <span className="text-xs font-bold tracking-[0.25em] uppercase text-accent animate-fade-up">About Us</span>
          <h1 className="mt-3 font-display font-bold text-5xl md:text-7xl max-w-3xl animate-fade-up delay-100">
            Lighting Nigeria with <span className="text-accent">style & soul.</span>
          </h1>
          <p className="mt-6 text-lg opacity-85 max-w-2xl animate-fade-up delay-200">
            Vinsom Concepts Ltd is a trusted lighting and interior design brand built on quality, affordability and a customer-first promise.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="mx-auto max-w-7xl px-5 lg:px-10 grid lg:grid-cols-2 gap-14 items-center">
          <div className="relative animate-fade-up">
            <img src={bedroom} alt="Designed interior" width={1200} height={900} loading="lazy" className="rounded-2xl shadow-elegant w-full" />
            <div className="absolute -bottom-6 -right-6 bg-accent text-accent-foreground rounded-2xl p-6 shadow-warm">
              <div className="font-display font-bold text-3xl">5+</div>
              <div className="text-xs uppercase tracking-wider">Years lighting Nigeria</div>
            </div>
          </div>
          <div className="animate-fade-up delay-100">
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-accent">Who We Are</span>
            <h2 className="mt-3 font-display font-bold text-4xl md:text-5xl">A team obsessed with great spaces.</h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              We're a Nigerian-owned lighting and interior design company focused on delivering high-quality light fittings to homes and businesses across the country. Our goal is to combine style, durability and affordability to meet every customer's needs.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              From a single pendant bulb to a full home fit-out — we treat every project with the same care.
            </p>
          </div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="py-24 bg-gradient-soft">
        <div className="mx-auto max-w-7xl px-5 lg:px-10 grid md:grid-cols-2 gap-6">
          {[
            { icon: Target, label: "Mission", title: "Reliable, stylish lighting for everyday living.", desc: "To provide lighting and interior solutions that enhance how people live, work and gather." },
            { icon: Heart, label: "Vision", title: "Nigeria's most-loved lighting brand.", desc: "To be recognised across Africa for quality products, fair pricing and outstanding customer care." },
          ].map((b, i) => (
            <div key={b.label} className="p-10 rounded-2xl bg-card border border-border hover-lift animate-fade-up" style={{ animationDelay: `${i * 100}ms` }}>
              <div className="h-14 w-14 rounded-xl bg-gradient-hero text-primary-foreground flex items-center justify-center shadow-glow">
                <b.icon className="h-7 w-7" />
              </div>
              <span className="mt-5 inline-block text-xs font-bold tracking-[0.25em] uppercase text-accent">{b.label}</span>
              <h3 className="mt-2 font-display font-bold text-2xl">{b.title}</h3>
              <p className="mt-3 text-muted-foreground">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <div className="max-w-xl mb-14">
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-accent">Why we stand out</span>
            <h2 className="mt-3 font-display font-bold text-4xl md:text-5xl">What makes us different.</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Award, t: "Premium Materials", d: "Sourced from the best — built to last in our climate." },
              { icon: Heart, t: "Customer First", d: "Honest advice. Real recommendations. No upselling." },
              { icon: Users, t: "Real Experts", d: "A team that lives and breathes lighting and interiors." },
              { icon: Target, t: "Fair Pricing", d: "Premium quality without the premium markup." },
            ].map((v, i) => (
              <div key={v.t} className="p-6 rounded-2xl border border-border bg-card hover-lift animate-fade-up" style={{ animationDelay: `${i * 80}ms` }}>
                <v.icon className="h-7 w-7 text-accent" />
                <h3 className="mt-4 font-display font-bold text-lg">{v.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-soft">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <h2 className="font-display font-bold text-3xl md:text-4xl">Want to work with us?</h2>
          <p className="mt-4 text-muted-foreground">Whether it's a single bulb or a full fit-out — let's talk.</p>
          <Link to="/contact" className="group mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-glow hover:scale-105 transition-transform">
            Get in touch <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </>
  );
}
