import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Ahmed Raza",
    location: "DHA Lahore",
    text: "AI On transformed our 5-bedroom villa. The automated lighting alone cut our electricity bill by 35%. The security system gives us peace of mind when we're traveling.",
    rating: 5,
  },
  {
    name: "Fatima Malik",
    location: "Bahria Town Islamabad",
    text: "The climate control is incredible — it learned our family's routine in just two weeks. Our home is always at the perfect temperature, and we barely notice the UPS switchovers now.",
    rating: 5,
  },
  {
    name: "Usman Sheikh",
    location: "Clifton Karachi",
    text: "We automated our locks and cameras with AI On. The app-based access control means I can let in guests remotely. Top-notch service and installation team.",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="testimonials" className="relative py-28">
      <div className="absolute inset-0 gradient-mesh opacity-30" />
      <div className="container mx-auto px-6 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-mono text-sm tracking-[0.2em] uppercase mb-3">
            Trusted Across Pakistan
          </p>
          <h2 className="text-3xl md:text-5xl font-black text-foreground mb-4">
            What Our Clients Say
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
              className="glass-panel rounded-2xl p-8 relative"
            >
              <Quote className="w-8 h-8 text-primary/20 absolute top-6 right-6" />
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, j) => (
                  <Star
                    key={j}
                    className="w-4 h-4 fill-accent text-accent"
                  />
                ))}
              </div>
              <p className="text-foreground/90 text-sm leading-relaxed mb-6">
                "{t.text}"
              </p>
              <div>
                <p className="text-foreground font-semibold text-sm">{t.name}</p>
                <p className="text-muted-foreground text-xs">{t.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
