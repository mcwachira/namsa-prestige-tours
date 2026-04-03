"use client";

import { useState, useId } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle, AlertCircle, Gift, Globe, Bell } from "lucide-react";

type Status = "idle" | "loading" | "success" | "error";

const BENEFITS = [
  { icon: Gift,  text: "Exclusive member-only deals" },
  { icon: Globe, text: "New destination guides" },
  { icon: Bell,  text: "Early access to tours" },
];

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const emailId = useId();
  const statusId = useId();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) throw new Error("Subscription failed");

      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
      setErrorMsg("Something went wrong. Please try again.");
    }
  };

  return (
    <section
      className="section-padding   relative overflow-hidden"
      aria-labelledby="newsletter-heading"
    >
      {/* Decorative orbs */}
      <div
        className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-primary/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-primary/8 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="container mx-auto max-w-5xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left: copy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            <span
              className="inline-flex items-center gap-2 text-primary uppercase tracking-[0.25em] text-xs font-semibold mb-5"
              aria-hidden="true"
            >
              <span className="h-px w-8 bg-primary/60 inline-block" />
              Stay Updated
            </span>
            <h2
              id="newsletter-heading"
              className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-5 leading-tight"
            >
              Get Africa in
              <br />
              <span className="text-gradient-gold">Your Inbox</span>
            </h2>
            <p className="text-sexondary mb-8 leading-relaxed">
              Join over 5,000 travellers receiving exclusive deals, expert
              destination guides, and early access to our newest tours — all
              curated by our Africa specialists.
            </p>

            {/* Benefits */}
            <ul className="space-y-3" role="list">
              {BENEFITS.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-lg bg-primary/15 flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <Icon className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-sm text-prinary-foreground/75">{text}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.1 }}
          >
            <div className="bg-secondary-foreground/5 border border-secondary-foreground/10 rounded-3xl p-8">
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    role="alert"
                    className="flex flex-col items-center text-center py-6"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/15 flex items-center justify-center mb-4">
                      <CheckCircle className="h-8 w-8 text-emerald-400" aria-hidden="true" />
                    </div>
                    <h3 className="font-heading font-bold text-xl mb-2">You're subscribed! 🎉</h3>
                    <p className="text-primary-foreground/65 text-sm">
                      Watch your inbox for exclusive deals and Africa's best travel stories.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    aria-describedby={status === "error" ? statusId : undefined}
                  >
                    <p className="font-heading font-semibold text-primary text-lg mb-1">
                      Subscribe for free
                    </p>
                    <p className="text-secondary text-sm mb-6">
                      No spam, unsubscribe anytime.
                    </p>

                    <div className="space-y-3">
                      <div>
                        <label htmlFor={emailId} className="block text-xs font-semibold mb-1.5 text-secondary-foreground/80">
                          Email Address
                        </label>
                        <input
                          id={emailId}
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="your@email.com"
                          required
                          aria-required="true"
                          aria-invalid={status === "error"}
                          disabled={status === "loading"}
                          autoComplete="email"
                          className="w-full px-4 py-3 rounded-xl bg-secondary-foreground/10 border border-primary text-secondary placeholder:text-secondary outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-primary transition-all disabled:opacity-60 transition-colors"
                        />
                      </div>

                      {status === "error" && (
                        <p
                          id={statusId}
                          role="alert"
                          className="flex items-center gap-2 text-red-400 text-sm"
                        >
                          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                          {errorMsg}
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={status === "loading" || !email}
                        aria-busy={status === "loading"}
                        className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-yellow-500 transition-colors disabled:opacity-55 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                      >
                        {status === "loading" ? (
                          <>
                            <span
                              className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin"
                              aria-hidden="true"
                            />
                            Subscribing…
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4" aria-hidden="true" />
                            Subscribe Now
                          </>
                        )}
                      </button>
                    </div>

                    <p className="mt-4 text-xs text-secondary-foreground/35 text-center">
                      By subscribing you agree to our{" "}
                      <a
                        href="/privacy"
                        className="underline hover:text-secondary-foreground/60 transition-colors focus-visible:outline-none focus-visible:text-secondary-foreground/60"
                      >
                        Privacy Policy
                      </a>
                      .
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}