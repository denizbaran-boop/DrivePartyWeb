"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, Mail, ShieldCheck, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";
import GlassCard from "@/components/ui/GlassCard";

type SubmitState = "idle" | "loading" | "success" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Waitlist() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<SubmitState>("idle");
  const [message, setMessage] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalizedEmail = email.trim().toLowerCase();

    if (!EMAIL_RE.test(normalizedEmail)) {
      setStatus("error");
      setMessage("Lütfen geçerli bir e-posta adresi gir.");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: normalizedEmail }),
      });

      if (!response.ok) {
        throw new Error("Waitlist request failed");
      }

      try {
        localStorage.setItem("drive-party-waitlist-email", normalizedEmail);
      } catch {
        // Local storage is a convenience only; the API response is the source of truth.
      }

      setEmail("");
      setStatus("success");
      setMessage("You’re on the list. We’ll let you know when Drive Party launches.");
    } catch {
      setStatus("error");
      setMessage("Şu anda kayıt alınamadı. Lütfen biraz sonra tekrar dene.");
    }
  };

  return (
    <section id="waitlist" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-600/12 blur-3xl" />
        <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-blue-600/8 blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-500/30 bg-brand-500/10 text-brand-300 text-sm font-semibold mb-6">
              <Sparkles className="w-4 h-4" />
              Private beta yakında
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight mb-5">
              Lansmanı ilk duyanlardan
              <span className="text-gradient"> biri ol.</span>
            </h2>
            <p className="text-lg text-white/45 leading-relaxed max-w-xl">
              Bekleme listesine katılanlar lansman haberlerini, ilk beta davetlerini ve özellik
              oylamalarını öncelikli alır.
            </p>

            <div className="mt-8 grid sm:grid-cols-3 gap-3">
              {["Erken erişim", "Lansman bildirimi", "Özellik oylaması"].map((item) => (
                <div key={item} className="rounded-2xl border border-white/8 bg-white/4 px-4 py-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mb-2" />
                  <p className="text-sm font-semibold text-white/75">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <GlassCard glow className="p-5 sm:p-7 border border-brand-500/20">
              <div className="flex items-start gap-3 mb-6">
                <div className="w-11 h-11 rounded-2xl bg-brand-500/15 border border-brand-500/25 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-brand-300" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-white">Join the Waitlist</h3>
                  <p className="text-sm text-white/45 mt-1">
                    Drive Party iOS ve Android için hazır olduğunda haber verelim.
                  </p>
                </div>
              </div>

              <form onSubmit={submit} noValidate className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-3">
                  <label htmlFor="waitlist-email" className="sr-only">
                    E-posta adresi
                  </label>
                  <input
                    id="waitlist-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    disabled={status === "loading"}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (status === "error") {
                        setStatus("idle");
                        setMessage("");
                      }
                    }}
                    aria-describedby="waitlist-consent waitlist-message"
                    className="min-h-[56px] flex-1 rounded-2xl border border-white/12 bg-black/25 px-4 text-base text-white placeholder:text-white/30 outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-500/40 disabled:cursor-not-allowed disabled:opacity-60"
                  />
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full sm:w-auto sm:min-w-[180px]"
                    disabled={status === "loading"}
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Gönderiliyor
                      </>
                    ) : (
                      "Join the Waitlist"
                    )}
                  </Button>
                </div>

                <p id="waitlist-consent" className="text-xs text-white/40 leading-relaxed">
                  By joining, you agree to receive launch updates from Drive Party. You can unsubscribe anytime.
                </p>

                <div aria-live="polite" id="waitlist-message" className="min-h-[28px]">
                  {message ? (
                    <p
                      className={`text-sm font-medium ${
                        status === "success" ? "text-emerald-300" : "text-rose-300"
                      }`}
                    >
                      {message}
                    </p>
                  ) : null}
                </div>
              </form>

              <div className="mt-5 flex items-start gap-2 rounded-2xl border border-white/8 bg-white/4 p-4">
                <ShieldCheck className="w-4 h-4 text-brand-300 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-white/42 leading-relaxed">
                  E-posta adresini yalnızca Drive Party lansman ve beta güncellemeleri için kullanırız.
                  Detaylar gizlilik ve KVKK sayfalarında yer alır.
                </p>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
