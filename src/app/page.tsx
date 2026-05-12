"use client";

import {
  ArrowRight,
  BadgeCheck,
  BanknoteArrowUp,
  Building2,
  CheckCircle2,
  Clock3,
  CreditCard,
  Globe2,
  Headphones,
  Menu,
  Phone,
  ReceiptText,
  SendHorizontal,
  ShieldCheck,
  Smartphone,
  Sparkles,
  WalletCards,
  Wifi,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

const trustStats = [
  { value: "24 hr", label: "typical settlement window" },
  { value: "INR-NPR", label: "India to Nepal corridor" },
  { value: "7 days", label: "support and service access" },
];

const services = [
  {
    icon: BanknoteArrowUp,
    title: "India to Nepal Remittance",
    body: "Send money through a guided transfer journey with transparent status updates and careful compliance checks.",
  },
  {
    icon: Smartphone,
    title: "Mobile Recharge",
    body: "Recharge Nepali mobile numbers for family, staff, or customers without leaving the payment flow.",
  },
  {
    icon: Wifi,
    title: "Internet Bills",
    body: "Pay broadband and utility partners from one place with simple confirmations and digital receipts.",
  },
  {
    icon: ReceiptText,
    title: "Everyday Digital Services",
    body: "Support bill payments, top-ups, and common digital errands for customers who need one trusted counter.",
  },
];

const processSteps = [
  "Remit",
  "Recharge",
  "Bills",
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const inspirationImage =
    "https://i.pinimg.com/736x/68/98/06/689806a82cf313886be0055c475ac2ba.jpg";

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-reveal", {
        y: 32,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.1,
      });

      gsap.to(".orbit-dot", {
        y: -12,
        repeat: -1,
        yoyo: true,
        duration: 2.8,
        ease: "sine.inOut",
      });

      gsap.utils.toArray<HTMLElement>(".section-reveal").forEach((section) => {
        gsap.from(section, {
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
          },
          y: 38,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
        });
      });

      gsap.utils.toArray<HTMLElement>(".card-reveal").forEach((card, index) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 86%",
          },
          y: 26,
          opacity: 0,
          duration: 0.7,
          delay: (index % 4) * 0.06,
          ease: "power2.out",
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={rootRef} className="min-h-screen overflow-hidden bg-[#f8f3ed] text-[#211817]">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/20 bg-[#211817]/88 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
          <a href="#home" className="flex items-center gap-3" aria-label="MunalOnline home">
            <span className="grid size-11 place-items-center rounded-md bg-[#f6c45d] text-[#2b1517] shadow-[0_12px_30px_rgba(246,196,93,0.28)]">
              <Globe2 size={23} strokeWidth={2.4} />
            </span>
            <span className="leading-tight">
              <span className="block text-lg font-semibold text-white">MunalOnline</span>
              <span className="block text-xs font-medium uppercase tracking-[0.28em] text-[#f6c45d]">
                Remit Nepal
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="text-sm font-medium text-white/76 transition hover:text-white">
                {item.label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-md bg-[#9f2732] px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_35px_rgba(159,39,50,0.3)] transition hover:bg-[#7d1e28] md:flex"
          >
            Start Transfer <ArrowRight size={16} />
          </a>

          <button
            type="button"
            className="grid size-11 place-items-center rounded-md border border-white/16 text-white md:hidden"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-white/10 bg-[#211817] px-5 py-5 md:hidden">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-md px-3 py-3 text-base font-medium text-white/82 hover:bg-white/8"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <section id="home" className="relative pt-28 sm:pt-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_16%,rgba(159,39,50,0.16),transparent_30%),radial-gradient(circle_at_86%_8%,rgba(246,196,93,0.22),transparent_28%),linear-gradient(135deg,#fbf6ee_0%,#f3e5d7_54%,#fffaf2_100%)]" />
        <div className="absolute bottom-0 right-0 hidden h-[68%] w-[38vw] bg-[#211817] lg:block" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-14 sm:px-8 lg:grid-cols-[1fr_0.82fr] lg:px-10 lg:pb-16">
          <div className="max-w-2xl py-4 lg:py-8">
            <div className="hero-reveal mb-5 inline-flex items-center gap-2 rounded-md border border-[#9f2732]/16 bg-white/78 px-4 py-2 text-sm font-semibold text-[#7d1e28] shadow-sm backdrop-blur">
              <Sparkles size={16} />
              India to Nepal Remittance services
            </div>
            <h1 className="hero-reveal text-4xl font-semibold leading-[1.04] tracking-normal text-[#211817] sm:text-5xl lg:text-6xl">
              Send money home through one trusted Way.
            </h1>
            <p className="hero-reveal mt-6 max-w-xl text-base leading-7 text-[#5c504d] sm:text-lg">
              MunalOnline helps customers move money from India to Nepal, recharge phones, pay internet bills, and manage everyday digital services from one professional platform.
            </p>
            <div className="hero-reveal mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#9f2732] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(159,39,50,0.24)] transition hover:bg-[#7d1e28]"
              >
                Request a Transfer <ArrowRight size={18} />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-[#211817]/14 bg-white/70 px-5 py-3.5 text-sm font-semibold text-[#211817] transition hover:bg-white"
              >
                Explore Services
              </a>
            </div>
            <div className="hero-reveal mt-8 grid gap-3 sm:grid-cols-3">
              {trustStats.map((stat) => (
                <div key={stat.label} className="rounded-md border border-[#211817]/8 bg-white/64 px-4 py-3 shadow-sm backdrop-blur">
                  <strong className="block text-xl font-semibold text-[#9f2732]">{stat.value}</strong>
                  <span className="mt-1 block text-xs leading-5 text-[#6c5f5a]">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-reveal relative mx-auto w-full max-w-[470px] lg:mr-0">
            <div className="absolute -left-6 top-8 h-52 w-52 bg-[#f6c45d]/25 blur-3xl" />
            <div className="absolute -right-6 bottom-8 h-56 w-56 bg-[#9f2732]/16 blur-3xl" />

            <div className="relative rounded-md border border-white/20 bg-white/24 p-3 shadow-[0_26px_76px_rgba(33,24,23,0.18)] backdrop-blur-xl">
              <div className="overflow-hidden rounded-md bg-white">
                <div className="relative bg-[#211817] p-5 text-white">
                  <div
                    className="absolute inset-x-0 top-0 h-24 bg-cover bg-center opacity-28"
                    style={{
                      backgroundImage: `linear-gradient(90deg, rgba(33,24,23,0.78), rgba(159,39,50,0.36)), url(${inspirationImage})`,
                    }}
                    aria-hidden="true"
                  />
                  <div className="relative flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm text-white/62">Available wallet balance</p>
                      <p className="mt-2 text-3xl font-semibold">NPR 84,250</p>
                    </div>
                    <span className="grid size-11 place-items-center rounded-md bg-[#f6c45d] text-[#2b1517]">
                      <WalletCards size={22} />
                    </span>
                  </div>

                  <div className="relative mt-6 rounded-md border border-white/10 bg-white/[0.07] p-4">
                    <div className="flex items-center justify-between text-sm text-white/66">
                      <span>Live transfer</span>
                      <span>INR to NPR</span>
                    </div>
                    <div className="mt-4 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#f6c45d]">You pay</p>
                        <p className="mt-1 text-2xl font-semibold">25,000</p>
                        <p className="text-xs text-white/50">INR</p>
                      </div>
                      <span className="orbit-dot grid size-10 place-items-center rounded-full bg-[#9f2732]">
                        <SendHorizontal size={18} />
                      </span>
                      <div className="text-right">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#f6c45d]">They get</p>
                        <p className="mt-1 text-2xl font-semibold">40,000</p>
                        <p className="text-xs text-white/50">NPR</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid gap-3 p-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-md bg-[#f8f3ed] p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9f2732]">Rate</p>
                      <p className="mt-1 text-xl font-semibold text-[#211817]">1.60 NPR</p>
                    </div>
                    <div className="rounded-md bg-[#f8f3ed] p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9f2732]">Status</p>
                      <p className="mt-1 text-xl font-semibold text-[#211817]">Ready</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    {processSteps.map((step, index) => {
                      const icons = [BanknoteArrowUp, Smartphone, Wifi];
                      const Icon = icons[index];
                      return (
                        <div key={step} className="rounded-md border border-[#211817]/10 bg-white p-3 text-center shadow-sm">
                          <Icon className="mx-auto text-[#9f2732]" size={19} />
                          <p className="mt-2 text-xs font-semibold text-[#211817]">{step}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="bg-[#211817] px-5 py-20 text-white sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="section-reveal">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#f6c45d]">About MunalOnline</p>
            <h2 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">Built for families, workers, and businesses connected across the border.</h2>
          </div>
          <div className="section-reveal grid gap-5 text-white/72">
            <p className="text-lg leading-8">
              Inspired by the warm, ceremonial confidence of Nepal&apos;s visual culture, the interface uses rich contrast and careful spacing while staying practical for everyday customers.
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { icon: ShieldCheck, label: "Secure checks" },
                { icon: Clock3, label: "Clear tracking" },
                { icon: Headphones, label: "Human support" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="card-reveal rounded-md border border-white/10 bg-white/[0.05] p-5">
                  <Icon className="text-[#f6c45d]" size={24} />
                  <p className="mt-4 font-semibold text-white">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="section-reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#9f2732]">Services</p>
              <h2 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">
                One dependable counter for money transfer and digital payments.
              </h2>
            </div>
            <p className="max-w-md text-lg leading-8 text-[#6c5f5a]">
              Designed to feel premium on desktop and quick on phones, with direct paths to the tasks customers actually need.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {services.map(({ icon: Icon, title, body }) => (
              <article
                key={title}
                className="card-reveal group rounded-md border border-[#211817]/10 bg-white p-6 shadow-[0_18px_55px_rgba(33,24,23,0.08)] transition hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(159,39,50,0.14)]"
              >
                <div className="grid size-12 place-items-center rounded-md bg-[#9f2732]/10 text-[#9f2732] transition group-hover:bg-[#9f2732] group-hover:text-white">
                  <Icon size={24} />
                </div>
                <h3 className="mt-7 text-xl font-semibold">{title}</h3>
                <p className="mt-4 leading-7 text-[#6c5f5a]">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#efe1d2] px-5 py-20 sm:px-8 lg:px-10">
        <div className="section-reveal mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div className="rounded-md bg-[#9f2732] p-8 text-white shadow-[0_25px_70px_rgba(159,39,50,0.22)] sm:p-10">
            <BadgeCheck className="text-[#f6c45d]" size={34} />
            <h2 className="mt-6 text-3xl font-semibold sm:text-4xl">A professional digital front door for cross-border service.</h2>
            <p className="mt-5 text-lg leading-8 text-white/78">
              The page balances cultural warmth with fintech discipline: clear actions, responsive sections, and no unnecessary visual clutter.
            </p>
          </div>
          <div className="grid gap-4">
            {[
              "Transparent customer journey from inquiry to payout",
              "Service expansion ready for recharge, internet, and bill modules",
              "Mobile-first layout for customers visiting from WhatsApp, social, or search",
            ].map((item) => (
              <div key={item} className="card-reveal flex items-start gap-4 rounded-md bg-white p-5 shadow-sm">
                <CheckCircle2 className="mt-1 shrink-0 text-[#9f2732]" size={22} />
                <p className="text-lg font-medium leading-7 text-[#3b302d]">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 rounded-md bg-[#211817] p-6 text-white shadow-[0_28px_90px_rgba(33,24,23,0.22)] sm:p-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="section-reveal">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#f6c45d]">Contact</p>
            <h2 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">Ready to serve customers between India and Nepal?</h2>
            <p className="mt-6 text-lg leading-8 text-white/70">
              Use this section for branch details, WhatsApp, onboarding, or a lead form when the backend is ready.
            </p>
            <div className="mt-8 grid gap-4">
              {[
                { icon: Phone, text: "+91 9512274078" },
                { icon: Building2, text: "India operations, Nepal payout network" },
                { icon: CreditCard, text: "Remittance, recharge, bills, and digital support" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3 text-white/78">
                  <span className="grid size-10 place-items-center rounded-md bg-white/8 text-[#f6c45d]">
                    <Icon size={19} />
                  </span>
                  <span className="font-medium">{text}</span>
                </div>
              ))}
            </div>
          </div>

          <form className="section-reveal grid gap-4 rounded-md bg-white p-5 text-[#211817] sm:p-7">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold">
                Full name
                <input className="rounded-md border border-[#211817]/12 px-4 py-3 outline-none transition focus:border-[#9f2732]" placeholder="Your name" />
              </label>
              <label className="grid gap-2 text-sm font-semibold">
                Phone number
                <input className="rounded-md border border-[#211817]/12 px-4 py-3 outline-none transition focus:border-[#9f2732]" placeholder="+91" />
              </label>
            </div>
            <label className="grid gap-2 text-sm font-semibold">
              Service needed
              <select className="rounded-md border border-[#211817]/12 px-4 py-3 outline-none transition focus:border-[#9f2732]">
                <option>Send money to Nepal</option>
                <option>Mobile recharge</option>
                <option>Internet or bill payment</option>
                <option>Digital service support</option>
              </select>
            </label>
            <label className="grid gap-2 text-sm font-semibold">
              Message
              <textarea className="min-h-32 rounded-md border border-[#211817]/12 px-4 py-3 outline-none transition focus:border-[#9f2732]" placeholder="Tell us what you need" />
            </label>
            <button
              type="button"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-[#9f2732] px-6 py-4 font-semibold text-white transition hover:bg-[#7d1e28]"
            >
              Send Inquiry <ArrowRight size={18} />
            </button>
          </form>
        </div>
      </section>

      <footer className="border-t border-[#211817]/10 px-5 py-8 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-[#6c5f5a] md:flex-row">
          <p>(c) 2026 MunalOnline. Remittance and digital service platform.</p>
          <p>Designed for India to Nepal money movement.</p>
        </div>
      </footer>
    </main>
  );
}
