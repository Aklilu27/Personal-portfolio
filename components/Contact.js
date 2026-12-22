"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  CircleCheck,
  CircleX,
  LoaderCircle,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";

const initialForm = { name: "", email: "", subject: "", message: "" };

const contactMethods = [
  {
    icon: Mail,
    title: "Email",
    details: "akililuabera44@gmail.com",
    link: "mailto:akililuabera44@gmail.com",
    external: false,
  },
  {
    icon: MapPin,
    title: "Location",
    details: "Arba Minch, Ethiopia",
    link: "https://www.google.com/maps/place/Kola+Shara/@6.0660904,37.5256999,12.78z/data=!4m5!3m4!1s0x17baa39090591ae3:0x6091c3e9f7692c5!8m2!3d6.0902029!4d37.5675774?entry=ttu&g_ep=EgoyMDI2MDExMy4wIKXMDSoKLDEwMDc5MjA2OUgBUAM%3D",
    external: true,
  },
  {
    icon: Phone,
    title: "Phone",
    details: "+251 909 630346",
    link: "tel:+251909630346",
    external: false,
  },
];

const fieldClass =
  "w-full rounded-xl border border-white/10 bg-[#070b13] px-4 py-3.5 text-[15px] text-[#f3f5ee] outline-none transition-all duration-200 placeholder:text-[#5f6b80] hover:border-white/20 focus:border-[#c7f35a]/60 focus:ring-4 focus:ring-[#c7f35a]/10";

export default function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("");
  const statusTimer = useRef(null);

  useEffect(() => {
    return () => {
      if (statusTimer.current) clearTimeout(statusTimer.current);
    };
  }, []);

  const handleChange = (event) => {
    setFormData((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("");

    if (statusTimer.current) {
      clearTimeout(statusTimer.current);
      statusTimer.current = null;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json().catch(() => ({}));

      if (response.ok) {
        setSubmitStatus("success");
        setFormData(initialForm);
      } else {
        setSubmitStatus("error");
        console.error("Error:", result.error);
      }
    } catch (error) {
      console.error("Error sending email:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
      statusTimer.current = setTimeout(() => setSubmitStatus(""), 8000);
    }
  };

  return (
    <section
      id="contact"
      className="section-pad relative overflow-hidden border-t border-white/10 bg-[#080d16]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -right-24 h-[480px] w-[480px] rounded-full bg-[#c7f35a]/[0.07] blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 h-[380px] w-[380px] rounded-full bg-[#3b82f6]/[0.08] blur-[120px]"
      />

      <div className="section-shell relative">
        {/* Header */}
        <div className="grid gap-6 lg:grid-cols-[1fr_0.7fr] lg:items-end">
          <div>
            <p className="eyebrow">04 — Contact</p>
            <h2 className="section-title mt-5 max-w-[700px]">
              Let&apos;s build something{" "}
              <span className="text-[#98a2b8]">useful together.</span>
            </h2>
          </div>
          <p className="section-copy max-w-md lg:justify-self-end lg:pb-1">
            Have a project, a role, or an idea worth exploring? My inbox is always open.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:mt-14 lg:grid-cols-12">
          {/* Contact information */}
          <div className="flex flex-col lg:col-span-5">
            <h3 className="text-xl font-semibold tracking-[-0.025em] text-[#f3f5ee] sm:text-2xl">
              Let&apos;s start a conversation
            </h3>
            <p className="mt-4 max-w-md text-[15px] leading-7 text-[#98a2b8]">
              I&apos;m always interested in new opportunities — whether it&apos;s
              collaborating on an exciting project, discussing AI technologies, or
              exploring how we can bring your ideas to life.
            </p>

            <div className="mt-8 overflow-hidden rounded-[1.75rem] border border-white/[0.08] bg-[#0b111c]">
              {contactMethods.map((method, index) => {
                const Icon = method.icon;
                return (
                  <a
                    key={method.title}
                    href={method.link}
                    {...(method.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className={`group flex items-center gap-4 px-5 py-4 transition-colors duration-200 hover:bg-white/[0.035] sm:px-6 ${
                      index !== 0 ? "border-t border-white/[0.07]" : ""
                    }`}
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#c7f35a]/20 bg-[#c7f35a]/[0.08] text-[#c7f35a] transition-colors duration-200 group-hover:bg-[#c7f35a] group-hover:text-[#0a1204]">
                      <Icon aria-hidden="true" size={19} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#7f8aa0]">
                        {method.title}
                      </span>
                      <span className="mt-1 block truncate text-sm font-medium text-[#f3f5ee] sm:text-[15px]">
                        {method.details}
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      size={17}
                      className="shrink-0 text-[#5f6b80] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#c7f35a]"
                    />
                  </a>
                );
              })}
            </div>

            <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#c7f35a]/15 bg-[#c7f35a]/[0.05] p-4 sm:p-5">
              <span className="mt-1.5 flex h-2.5 w-2.5 shrink-0 rounded-full bg-[#c7f35a] shadow-[0_0_0_4px_rgba(199,243,90,0.12)]" />
              <p className="text-sm leading-6 text-[#b6c0cf]">
                <strong className="font-semibold text-[#f3f5ee]">
                  Quick response:
                </strong>{" "}
                I typically reply as soon as possible. Feel free to reach out — I look
                forward to connecting with you.
              </p>
            </div>
          </div>

          {/* Contact form */}
          <div className="relative overflow-hidden rounded-[1.75rem] border border-white/[0.08] bg-[#0b111c] p-6 sm:p-8 lg:col-span-7 lg:p-9">
            <div
              aria-hidden="true"
              className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#c7f35a]/60 to-transparent"
            />

            <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#c7f35a]">
                  Send a message
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-[-0.025em] text-[#f3f5ee] sm:text-2xl">
                  Tell me about your project
                </h3>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5f6b80]">
                * Required fields
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-[13px] font-medium text-[#c4ccda]"
                  >
                    Full name <span className="text-[#c7f35a]">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    autoComplete="name"
                    className={fieldClass}
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-[13px] font-medium text-[#c4ccda]"
                  >
                    Email address <span className="text-[#c7f35a]">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    autoComplete="email"
                    className={fieldClass}
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-[13px] font-medium text-[#c4ccda]"
                >
                  Subject <span className="text-[#c7f35a]">*</span>
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className={fieldClass}
                  placeholder="What is this regarding?"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-[13px] font-medium text-[#c4ccda]"
                >
                  Message <span className="text-[#c7f35a]">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className={`${fieldClass} resize-none`}
                  placeholder="Tell me about your project or inquiry..."
                />
              </div>

              <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:shadow-none sm:w-auto sm:min-w-[190px]"
                >
                  {isSubmitting ? (
                    <>
                      <LoaderCircle
                        aria-hidden="true"
                        size={17}
                        className="animate-spin"
                      />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send message
                      <Send aria-hidden="true" size={16} />
                    </>
                  )}
                </button>
                <p className="text-center text-xs leading-5 text-[#7f8aa0] sm:text-right">
                  Your details stay private.
                  <br className="hidden sm:block" /> No spam, ever.
                </p>
              </div>

              <div aria-live="polite" role="status">
                {submitStatus === "success" && (
                  <div className="reveal flex items-start gap-3 rounded-xl border border-[#c7f35a]/25 bg-[#c7f35a]/[0.08] p-4 text-sm leading-6 text-[#e4f7b8]">
                    <CircleCheck
                      aria-hidden="true"
                      size={19}
                      className="mt-0.5 shrink-0 text-[#c7f35a]"
                    />
                    <span>
                      Thank you! Your message has been sent successfully. I&apos;ll get
                      back to you soon.
                    </span>
                  </div>
                )}
                {submitStatus === "error" && (
                  <div className="reveal flex items-start gap-3 rounded-xl border border-rose-400/25 bg-rose-400/[0.08] p-4 text-sm leading-6 text-rose-200">
                    <CircleX
                      aria-hidden="true"
                      size={19}
                      className="mt-0.5 shrink-0 text-rose-300"
                    />
                    <span>
                      There was an error sending your message. Please try again or
                      contact me directly by email.
                    </span>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
