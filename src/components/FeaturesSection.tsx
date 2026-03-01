import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Lightbulb,
  Lock,
  Thermometer,
  Zap,
  ShieldCheck,
  Wifi,
} from "lucide-react";

const features = [
  {
    icon: Lightbulb,
    title: "Lighting Control",
    description:
      "Automated dimming, scheduling, and mood lighting that saves up to 40% on electricity while creating the perfect ambiance for every moment.",
    color: "glow-amber" as const,
    iconColor: "text-glow-amber",
  },
  {
    icon: Thermometer,
    title: "Climate Control",
    description:
      "AI-driven HVAC management learns your comfort patterns and Pakistan's seasonal demands to keep your home ideal year-round.",
    color: "glow-cyan" as const,
    iconColor: "text-glow-cyan",
  },
  {
    icon: Lock,
    title: "Smart Locks & Security",
    description:
      "Biometric locks, video doorbells, and motion detection — monitor and control access to your home from anywhere in the world.",
    color: "glow-green" as const,
    iconColor: "",
  },
  {
    icon: Zap,
    title: "Energy Management",
    description:
      "Real-time energy dashboards, solar integration, and UPS optimization designed specifically for Pakistan's power infrastructure.",
    color: "glow-cyan" as const,
    iconColor: "text-glow-cyan",
  },
  {
    icon: ShieldCheck,
    title: "24/7 Monitoring",
    description:
      "AI-powered surveillance with instant alerts, live feeds, and automated responses to keep your family safe around the clock.",
    color: "glow-amber" as const,
    iconColor: "text-glow-amber",
  },
  {
    icon: Wifi,
    title: "Whole-Home Connectivity",
    description:
      "Mesh networking ensures every device communicates seamlessly — from gate sensors in DHA to rooftop solar panels.",
    color: "glow-green" as const,
    iconColor: "",
  },
];

function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof features)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`group glass-panel rounded-2xl p-8 hover:${feature.color} transition-shadow duration-500`}
    >
      <div
        className={`w-14 h-14 rounded-xl bg-secondary flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
      >
        <feature.icon
          className={`w-7 h-7 text-primary animate-pulse-glow ${feature.iconColor}`}
        />
      </div>
      <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
      <p className="text-muted-foreground leading-relaxed text-sm">
        {feature.description}
      </p>
    </motion.div>
  );
}

export default function FeaturesSection() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section id="features" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 gradient-mesh opacity-50" />
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-mono text-sm tracking-[0.2em] uppercase mb-3">
            What We Automate
          </p>
          <h2 className="text-3xl md:text-5xl font-black text-foreground mb-4">
            Intelligent Features
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Every system works together — learning your routines, optimizing your
            energy, and keeping your home secure.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>

        {/* Energy savings graphic */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mt-20 glass-panel rounded-2xl p-8 md:p-12"
        >
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1">
              <p className="text-primary font-mono text-sm tracking-[0.2em] uppercase mb-2">
                Energy Savings
              </p>
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Save Up to <span className="text-glow-amber">40%</span> on Monthly Bills
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Our AI continuously optimizes energy consumption across all connected
                devices. Combined with solar integration and Pakistan's net metering
                policies, homeowners see dramatic savings within the first quarter.
              </p>
            </div>
            <div className="flex-1 w-full">
              {/* Animated bar chart */}
              <div className="space-y-4">
                {[
                  { label: "Lighting", before: 100, after: 58, color: "bg-glow-amber" },
                  { label: "HVAC", before: 100, after: 65, color: "bg-primary" },
                  { label: "Appliances", before: 100, after: 75, color: "bg-glow-green" },
                ].map((item, i) => (
                  <div key={item.label}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-foreground font-medium">{item.label}</span>
                      <span className="text-muted-foreground font-mono text-xs">
                        {100 - item.after}% saved
                      </span>
                    </div>
                    <div className="h-3 bg-secondary rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full ${item.color} rounded-full`}
                        initial={{ width: "100%" }}
                        whileInView={{ width: `${item.after}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.3 + i * 0.2, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
