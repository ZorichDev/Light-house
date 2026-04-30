import { useState } from "react";
import { MapPin, Phone, Mail, MessageCircle, Send } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp.js";

function Field({ label, name, type = "text", required }) {
  return (
    <div>
      <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">{label}</label>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
      />
    </div>
  );
}

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const msg = `Hello Vinsom Concepts, my name is ${data.get("name")}.

Email: ${data.get("email")}
Phone: ${data.get("phone")}

Message:
${data.get("message")}`;
    window.open(whatsappLink(msg), "_blank");
    setSent(true);
    e.currentTarget.reset();
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <>
      <section className="relative bg-gradient-hero text-primary-foreground py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-15" />
        <div className="absolute top-16 right-16 h-3 w-3 rounded-full bg-accent animate-glow" />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-10">
          <span className="text-xs font-bold tracking-[0.25em] uppercase text-accent animate-fade-up">Contact</span>
          <h1 className="mt-3 font-display font-bold text-5xl md:text-7xl animate-fade-up delay-100">Get in touch.</h1>
          <p className="mt-5 text-lg opacity-85 max-w-xl animate-fade-up delay-200">
            Have questions or ready to order? Reach out — we usually respond on WhatsApp within minutes.
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-background">
        <div className="mx-auto max-w-7xl px-5 lg:px-10 grid lg:grid-cols-5 gap-10">
          {/* Info */}
          <div className="lg:col-span-2 space-y-4 animate-fade-up">
            {[
              { icon: MapPin, label: "Visit", value: "Lagos, Nigeria" },
              { icon: Phone, label: "Call", value: "+234 XXX XXX XXXX" },
              { icon: Mail, label: "Email", value: "info@vinsomconcepts.com" },
              { icon: MessageCircle, label: "WhatsApp", value: "Click to chat — fastest reply" },
            ].map((c) => (
              <div key={c.label} className="p-6 rounded-2xl border border-border bg-card flex items-start gap-4 hover-lift">
                <div className="h-12 w-12 rounded-xl bg-gradient-warm flex items-center justify-center text-accent-foreground shrink-0">
                  <c.icon className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-accent">{c.label}</div>
                  <div className="mt-1 font-medium text-foreground">{c.value}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-3 p-8 lg:p-10 rounded-2xl border border-border bg-card shadow-elegant animate-fade-up delay-100">
            <h2 className="font-display font-bold text-2xl mb-1">Send us a message</h2>
            <p className="text-sm text-muted-foreground mb-6">We'll forward this straight to our WhatsApp.</p>

            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Full Name" name="name" required />
              <Field label="Phone Number" name="phone" type="tel" required />
            </div>
            <div className="mt-4">
              <Field label="Email Address" name="email" type="email" required />
            </div>
            <div className="mt-4">
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Message</label>
              <textarea
                name="message"
                required
                rows={5}
                placeholder="Tell us what you need..."
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary resize-none"
              />
            </div>
            <button
              type="submit"
              className="group mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-glow hover:scale-105 transition-transform"
            >
              {sent ? "Opening WhatsApp..." : "Send Message"}
              <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </form>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <div className="rounded-2xl overflow-hidden border border-border h-80 bg-gradient-hero text-primary-foreground flex flex-col items-center justify-center text-center p-8 relative">
            <div className="absolute inset-0 dot-grid opacity-15" />
            <MapPin className="h-12 w-12 text-accent relative" />
            <h3 className="mt-4 font-display font-bold text-2xl relative">Visit our showroom</h3>
            <p className="mt-2 opacity-85 relative">Lagos, Nigeria — by appointment. Contact us online for fast service.</p>
          </div>
        </div>
      </section>
    </>
  );
}
