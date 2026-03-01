import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, CheckCircle, Send } from "lucide-react";

const steps = [
  {
    id: "areas",
    question: "Which rooms or devices do you want to automate?",
    type: "multi" as const,
    options: [
      "Lighting",
      "Locks & Security",
      "HVAC / Climate",
      "Energy / Solar",
      "Entertainment",
      "Full Home",
    ],
  },
  {
    id: "timeline",
    question: "When are you planning to implement smart solutions?",
    type: "single" as const,
    options: [
      "Within 1 month",
      "1–3 months",
      "3–6 months",
      "Just exploring",
    ],
  },
  {
    id: "budget",
    question: "What is your budget range?",
    type: "single" as const,
    options: [
      "PKR 1–3 Lakh",
      "PKR 3–8 Lakh",
      "PKR 8–15 Lakh",
      "PKR 15 Lakh+",
    ],
  },
  {
    id: "contact",
    question: "Great! How can we reach you?",
    type: "contact" as const,
    options: [],
  },
];

export default function CTAForm() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [contact, setContact] = useState({ name: "", phone: "", email: "" });
  const [submitted, setSubmitted] = useState(false);

  const current = steps[step];

  const toggleOption = (option: string) => {
    const key = current.id;
    const prev = answers[key] || [];
    if (current.type === "single") {
      setAnswers({ ...answers, [key]: [option] });
    } else {
      setAnswers({
        ...answers,
        [key]: prev.includes(option)
          ? prev.filter((o) => o !== option)
          : [...prev, option],
      });
    }
  };

  const canProceed = () => {
    if (current.type === "contact") {
      return contact.name.trim() && (contact.phone.trim() || contact.email.trim());
    }
    return (answers[current.id] || []).length > 0;
  };

  const next = () => {
    if (step < steps.length - 1) setStep(step + 1);
    else {
      setSubmitted(true);
    }
  };

  const back = () => {
    if (step > 0) setStep(step - 1);
  };

  return (
    <section id="contact" className="relative py-28">
      <div className="absolute inset-0 gradient-mesh opacity-40" />
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-primary font-mono text-sm tracking-[0.2em] uppercase mb-3">
            Start Your Journey
          </p>
          <h2 className="text-3xl md:text-5xl font-black text-foreground mb-4">
            Get Your Smart Home Quote
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Answer a few quick questions and we'll prepare a custom plan for your home.
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          {/* Progress */}
          <div className="flex gap-2 mb-8">
            {steps.map((_, i) => (
              <div
                key={i}
                className={`h-1 flex-1 rounded-full transition-colors duration-500 ${
                  i <= step ? "bg-primary" : "bg-secondary"
                }`}
              />
            ))}
          </div>

          <div className="glass-panel rounded-2xl p-8 md:p-12 min-h-[360px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center flex-1 text-center py-8"
                >
                  <CheckCircle className="w-16 h-16 text-glow-green mb-4" />
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    Thank You, {contact.name}!
                  </h3>
                  <p className="text-muted-foreground">
                    Our team will contact you within 24 hours with a personalized smart home plan.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.3 }}
                  className="flex-1"
                >
                  <p className="text-xs text-muted-foreground font-mono mb-2 uppercase tracking-wider">
                    Step {step + 1} of {steps.length}
                  </p>
                  <h3 className="text-xl md:text-2xl font-bold text-foreground mb-8">
                    {current.question}
                  </h3>

                  {current.type !== "contact" ? (
                    <div className="grid grid-cols-2 gap-3">
                      {current.options.map((opt) => {
                        const selected = (answers[current.id] || []).includes(opt);
                        return (
                          <button
                            key={opt}
                            onClick={() => toggleOption(opt)}
                            className={`text-left px-5 py-4 rounded-xl border text-sm font-medium transition-all duration-300 ${
                              selected
                                ? "border-primary bg-primary/10 text-primary glow-cyan"
                                : "border-border bg-secondary/30 text-foreground hover:border-primary/50"
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <input
                        type="text"
                        placeholder="Your name"
                        value={contact.name}
                        onChange={(e) =>
                          setContact({ ...contact, name: e.target.value })
                        }
                        className="w-full px-5 py-3 rounded-xl bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                      />
                      <input
                        type="tel"
                        placeholder="Phone number"
                        value={contact.phone}
                        onChange={(e) =>
                          setContact({ ...contact, phone: e.target.value })
                        }
                        className="w-full px-5 py-3 rounded-xl bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                      />
                      <input
                        type="email"
                        placeholder="Email address"
                        value={contact.email}
                        onChange={(e) =>
                          setContact({ ...contact, email: e.target.value })
                        }
                        className="w-full px-5 py-3 rounded-xl bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {!submitted && (
              <div className="flex justify-between mt-8">
                <button
                  onClick={back}
                  disabled={step === 0}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <button
                  onClick={next}
                  disabled={!canProceed()}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm disabled:opacity-30 hover:opacity-90 transition-all glow-cyan"
                >
                  {step === steps.length - 1 ? (
                    <>
                      Submit <Send className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      Next <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
