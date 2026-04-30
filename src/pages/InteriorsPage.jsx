import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle, Palette, Ruler, Sparkles } from "lucide-react";
import living from "@/assets/interior-living.jpg";
import bedroom from "@/assets/interior-bedroom.jpg";
import office from "@/assets/interior-office.jpg";
import { whatsappLink } from "@/lib/whatsapp.js";

const projects = [
  { img: living, title: "Living Room", tag: "Residential", desc: "Warm, layered lighting and statement furniture." },
  { img: bedroom, title: "Master Bedroom", tag: "Residential", desc: "Calm palette, soft pendants and accent walls." },
  { img: office, title: "Executive Office", tag: "Commercial", desc: "Crisp lines, glass partitions and architectural lighting." },
];

const services = [
  { icon: Palette, title: "Concept & Mood", desc: "We translate your style into a complete design direction — colors, textures, lighting." },
  { icon: Ruler, title: "Space Planning", desc: "Functional layouts that make every square meter work harder for you." },
  { icon: Sparkles, title: "Full Install", desc: "Furniture, finishes, fittings — installed and styled by our team, end-to-end." },
];

export default function InteriorsPage() {
  return (
    <>
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src={living} alt="Interior design" width={1920} height={900} className="h-full w-full object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to right, oklch(0.42 0.28 268 / 0.95), oklch(0.42 0.28 268 / 0.70), transparent)" }} />
        </div>
        <div className="relative mx-auto max-w-7xl px-5 lg:px-10 text-primary-foreground">
          <span className="text-xs font-bold tracking-[0.25em] uppercase text-accent animate-fade-up">Interior Design</span>
          <h1 className="mt-3 font-display font-bold text-5xl md:text-7xl max-w-3xl animate-fade-up delay-100">
            Spaces that<br /><span className="text-accent">tell your story.</span>
          </h1>
          <p className="mt-6 text-lg opacity-85 max-w-xl animate-fade-up delay-200">
            We design and furnish interiors that pair perfectly with our lighting — for homes, offices and businesses across Nigeria.
          </p>
          <a
            href={whatsappLink("Hello Vinsom Concepts, I'd like a quote for an interior design project. Project type: \nLocation: \nBudget range: \n")}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-semibold text-accent-foreground shadow-warm hover:scale-105 transition-transform animate-fade-up delay-300"
          >
            <MessageCircle className="h-4 w-4" /> Request a Quote
          </a>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <div className="max-w-2xl mb-14">
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-accent">What we do</span>
            <h2 className="mt-3 font-display font-bold text-4xl md:text-5xl">Design, light & install — under one roof.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {services.map((s, i) => (
              <div
                key={s.title}
                className="p-8 rounded-2xl bg-card border border-border hover-lift animate-fade-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="h-14 w-14 rounded-xl bg-gradient-hero flex items-center justify-center text-primary-foreground shadow-glow">
                  <s.icon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 font-display font-bold text-xl">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="py-24 lg:py-32 bg-gradient-soft">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <span className="text-xs font-bold tracking-[0.25em] uppercase text-accent">Selected Work</span>
              <h2 className="mt-3 font-display font-bold text-4xl md:text-5xl">Recent projects.</h2>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <article
                key={p.title}
                className="group relative overflow-hidden rounded-2xl bg-card animate-fade-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img src={p.img} alt={p.title} loading="lazy" width={1200} height={900} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/40 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 inset-x-0 p-6 text-primary-foreground">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent">{p.tag}</span>
                  <h3 className="mt-2 font-display font-bold text-2xl">{p.title}</h3>
                  <p className="mt-2 text-sm opacity-85">{p.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="mx-auto max-w-4xl px-5 lg:px-10 text-center">
          <h2 className="font-display font-bold text-3xl md:text-4xl">Let's design your next space.</h2>
          <p className="mt-4 text-muted-foreground">From small refreshes to complete fit-outs — we'd love to hear about your project.</p>
          <Link to="/contact" className="group mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-glow hover:scale-105 transition-transform">
            Start your project <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </>
  );
}
