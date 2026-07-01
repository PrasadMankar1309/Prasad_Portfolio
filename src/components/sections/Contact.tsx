"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, Phone, MapPin, CheckCircle2, Loader2 } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/shared/Icons";
import { personal } from "@/lib/data";
import { SectionHeader } from "@/components/shared/SectionHeader";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ToastState = {
  type: "success" | "error";
  message: string;
};

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(null), 4000);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const showToast = (type: ToastState["type"], message: string) => {
    setToast({ type, message });
  };

  const resetForm = () => {
    setForm({ name: "", email: "", subject: "", message: "" });
    setHoneypot("");
  };

  const validateForm = () => {
    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (honeypot.trim().length > 0) {
      return "Spam detected.";
    }
    if (name.length < 2 || name.length > 60) {
      return "Please enter your full name.";
    }
    if (!EMAIL_REGEX.test(email)) {
      return "Please enter a valid email address.";
    }
    if (subject.length < 5 || subject.length > 120) {
      return "Subject should be between 5 and 120 characters.";
    }
    if (message.length < 10 || message.length > 1200) {
      return "Message should be between 10 and 1200 characters.";
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationError = validateForm();
    if (validationError) {
      showToast("error", validationError);
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          botField: honeypot,
        }),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        const message = payload?.error || "Failed to send message. Please try again later.";
        throw new Error(message);
      }

      showToast("success", "Message sent successfully! I'll get back to you soon.");
      setStatus("success");
      resetForm();
      window.setTimeout(() => setStatus("idle"), 3000);
    } catch (error) {
      console.error("Contact API error:", error);
      showToast("error", "Failed to send message. Please try again later.");
      setStatus("idle");
    }
  };

  const contactInfo = [
    { icon: Mail, label: "Email", value: personal.email, href: `mailto:${personal.email}` },
    { icon: Phone, label: "Phone", value: personal.phone, href: `tel:${personal.phone}` },
    { icon: MapPin, label: "Location", value: personal.location, href: "#" },
  ];

  const socials = [
    { icon: GithubIcon, href: personal.github, label: "GitHub", color: "hover:bg-gray-500/10 hover:border-gray-500/40" },
    { icon: LinkedinIcon, href: personal.linkedin, label: "LinkedIn", color: "hover:bg-blue-500/10 hover:border-blue-500/40" },
    { icon: Mail, href: `mailto:${personal.email}`, label: "Email", color: "hover:bg-violet-500/10 hover:border-violet-500/40" },
  ];

  return (
    <section id="contact" className="py-24 sm:py-32 relative">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 70% at 50% 100%, hsl(262 83% 58% / 0.1) 0%, transparent 60%)",
        }}
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeader
          tag="Contact"
          title="Let's Build Something Great"
          subtitle="Open to full-time roles, internships, research collaborations, and freelance projects. Let's connect."
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left info panel */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="glass border border-border/50 rounded-2xl p-6">
              <h3 className="font-semibold mb-4 text-sm">Get In Touch</h3>
              <div className="space-y-4">
                {contactInfo.map(({ icon: Icon, label, value, href }) => (
                  <a
                    key={label}
                    href={href}
                    className="flex items-center gap-3 group"
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  >
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500/20 to-indigo-500/20 border border-violet-500/20 flex items-center justify-center flex-shrink-0 group-hover:from-violet-500/30 group-hover:to-indigo-500/30 transition-all">
                      <Icon className="w-4 h-4 text-violet-400" />
                    </div>
                    <div>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
                        {label}
                      </p>
                      <p className="text-xs font-medium group-hover:text-violet-400 transition-colors">
                        {value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Socials */}
            <div className="glass border border-border/50 rounded-2xl p-6">
              <h3 className="font-semibold mb-4 text-sm">Connect Online</h3>
              <div className="flex gap-3">
                {socials.map(({ icon: Icon, href, label, color }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className={`flex-1 flex flex-col items-center gap-1.5 py-3 glass border border-border/50 rounded-xl text-muted-foreground ${color} transition-all`}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-[10px]">{label}</span>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Availability indicator */}
            <div className="glass border border-emerald-500/20 bg-emerald-500/5 rounded-2xl p-4 flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
              <div>
                <p className="text-xs font-semibold text-emerald-400">Available for Opportunities</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">
                  Open to full-time, internship & research roles
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <div className="glass border border-border/50 rounded-2xl p-6 md:p-8 relative">
              {toast ? (
                <div
                  className={`pointer-events-none fixed bottom-6 right-6 z-50 max-w-sm rounded-2xl px-5 py-4 text-sm font-medium shadow-2xl shadow-black/20 transition-all ${
                    toast.type === "success"
                      ? "bg-emerald-500 text-white"
                      : "bg-rose-500 text-white"
                  }`}
                >
                  {toast.message}
                </div>
              ) : null}

              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">Message Sent!</h3>
                  <p className="text-sm text-muted-foreground">
                    Thanks for reaching out. I'll get back to you soon.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="absolute left-[-9999px] top-auto w-px h-px overflow-hidden" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input
                      id="website"
                      name="botField"
                      type="text"
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { id: "name", label: "Name", type: "text", placeholder: "Your name" },
                      { id: "email", label: "Email", type: "email", placeholder: "your@email.com" },
                    ].map(({ id, label, type, placeholder }) => (
                      <div key={id}>
                        <label
                          htmlFor={id}
                          className="block text-xs font-medium text-muted-foreground mb-1.5"
                        >
                          {label}
                        </label>
                        <input
                          id={id}
                          type={type}
                          placeholder={placeholder}
                          value={form[id as keyof typeof form]}
                          onChange={(e) => setForm({ ...form, [id]: e.target.value })}
                          required
                          className="w-full px-4 py-2.5 text-sm bg-background/50 border border-border/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-500/50 transition-all placeholder:text-muted-foreground/50"
                        />
                      </div>
                    ))}
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-xs font-medium text-muted-foreground mb-1.5"
                    >
                      Subject
                    </label>
                    <input
                      id="subject"
                      type="text"
                      placeholder="What's this about?"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      required
                      className="w-full px-4 py-2.5 text-sm bg-background/50 border border-border/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-500/50 transition-all placeholder:text-muted-foreground/50"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-medium text-muted-foreground mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      placeholder="Tell me about your project or opportunity..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      required
                      className="w-full px-4 py-2.5 text-sm bg-background/50 border border-border/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-500/50 transition-all resize-none placeholder:text-muted-foreground/50"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 font-semibold bg-gradient-to-r from-violet-500 to-indigo-600 text-white rounded-xl shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 disabled:opacity-70 transition-all"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
