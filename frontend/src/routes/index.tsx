import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Mic,
  Brain,
  MessageSquareText,
  Code2,
  Map,
  Trophy,
  Upload,
  Play,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Star,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  GlassCard,
  GradientButton,
  ProgressRing,
  FadeIn,
  SectionBadge,
  StatCard,
} from "@/components/ui-kit";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VerbaHire — Turn Every Interview Into Actionable Feedback" },
      {
        name: "description",
        content:
          "AI-powered interview intelligence. Upload mock interviews, get personalized communication and technical feedback, and increase hiring readiness.",
      },
      {
        property: "og:title",
        content: "VerbaHire — AI Interview Intelligence",
      },
      {
        property: "og:description",
        content:
          "Upload recordings, receive AI-powered insights, identify gaps, and land the offer.",
      },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Logos />
      <Features />
      <HowItWorks />
      <AIShowcase />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-20 pb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <SectionBadge>
            Now in private beta · Backed by AI engineers
          </SectionBadge>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mx-auto mt-6 max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
        >
          Turn every interview into{" "}
          <span className="gradient-text">actionable feedback</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground"
        >
          Upload interview recordings, receive AI-powered insights, improve
          communication, identify technical gaps, and increase hiring readiness.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <Link to="/upload">
            <GradientButton>
              <Upload className="h-4 w-4" />
              Analyze Interview
            </GradientButton>
          </Link>
          <GradientButton variant="ghost">
            <Play className="h-4 w-4" />
            Watch Demo
          </GradientButton>
        </motion.div>
        <HeroMockup />
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[600px] bg-[radial-gradient(ellipse_at_top,oklch(0.65_0.22_295/.25),transparent_60%)]" />
    </section>
  );
}

function HeroMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.4 }}
      className="mx-auto mt-16 max-w-5xl"
    >
      <div className="glass gradient-border rounded-3xl p-3 glow">
        <div className="rounded-2xl bg-background/60 p-6 md:p-8">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="md:col-span-1 flex items-center justify-center">
              <ProgressRing value={85} label="Hiring Readiness" />
            </div>
            <div className="md:col-span-2 grid grid-cols-2 gap-3">
              {[
                { label: "Communication", v: 88 },
                { label: "Technical", v: 79 },
                { label: "Confidence", v: 91 },
                { label: "Clarity", v: 84 },
              ].map((s) => (
                <div key={s.label} className="glass rounded-xl p-4">
                  <div className="text-xs text-muted-foreground">{s.label}</div>
                  <div className="mt-1 text-2xl font-semibold">
                    {s.v}
                    <span className="text-sm text-muted-foreground">/100</span>
                  </div>
                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                    <div
                      className="h-full gradient-brand"
                      style={{ width: `${s.v}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-5 glass rounded-xl p-4 text-left">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              AI Improvement Suggestions
            </div>
            <ul className="mt-3 space-y-2 text-sm">
              <li className="flex gap-2">
                <CheckCircle2 className="h-4 w-4 text-success mt-0.5 shrink-0" />
                Structure system-design answers using a clear scope →
                constraints → tradeoffs pattern.
              </li>
              <li className="flex gap-2">
                <CheckCircle2 className="h-4 w-4 text-success mt-0.5 shrink-0" />
                Reduce filler words ("um", "like") — detected 24 instances; aim
                for &lt; 8.
              </li>
              <li className="flex gap-2">
                <CheckCircle2 className="h-4 w-4 text-success mt-0.5 shrink-0" />
                Strengthen distributed systems vocabulary: replication, quorum,
                idempotency.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Logos() {
  const names = ["Acme", "Pulsar", "Northwind", "Lumen", "Vertex", "Quanta"];
  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <p className="text-center text-xs uppercase tracking-widest text-muted-foreground">
        Trusted by candidates from
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-60">
        {names.map((n) => (
          <div key={n} className="text-lg font-semibold tracking-tight">
            {n}
          </div>
        ))}
      </div>
    </section>
  );
}

function Features() {
  const features = [
    {
      icon: Brain,
      title: "AI Interview Analysis",
      desc: "Deep semantic understanding of your answers, structure, and tone.",
    },
    {
      icon: Mic,
      title: "Speech-to-Text Transcription",
      desc: "Word-perfect transcripts with speaker turns and timestamps.",
    },
    {
      icon: MessageSquareText,
      title: "Communication Feedback",
      desc: "Clarity, pacing, filler words, and storytelling guidance.",
    },
    {
      icon: Code2,
      title: "Technical Assessment",
      desc: "Detect knowledge gaps in CS fundamentals, system design, and stack.",
    },
    {
      icon: Map,
      title: "Personalized Improvement Plan",
      desc: "A weekly roadmap of drills tailored to your weak spots.",
    },
    {
      icon: Trophy,
      title: "Hiring Readiness Scoring",
      desc: "A single number that predicts your offer probability.",
    },
  ];
  return (
    <section id="features" className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
      <FadeIn className="text-center">
        <SectionBadge>Features</SectionBadge>
        <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
          Everything you need to{" "}
          <span className="gradient-text">interview better</span>
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          A complete intelligence layer on top of your mock interviews — built
          for serious candidates.
        </p>
      </FadeIn>
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => (
          <FadeIn key={f.title} delay={i * 0.05}>
            <GlassCard className="h-full">
              <div className="grid h-10 w-10 place-items-center rounded-xl gradient-brand">
                <f.icon className="h-5 w-5 text-white" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </GlassCard>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      n: "01",
      title: "Upload Recording",
      desc: "Drop in your interview audio or video. We support MP3, WAV, MP4, MOV.",
    },
    {
      n: "02",
      title: "AI Generates Transcript",
      desc: "Speaker-separated transcript with timestamps in under a minute.",
    },
    {
      n: "03",
      title: "AI Analyzes Interview",
      desc: "Communication, technical depth, confidence, and clarity scored in real time.",
    },
    {
      n: "04",
      title: "Receive Detailed Feedback",
      desc: "Strengths, gaps, and a personalized improvement roadmap.",
    },
  ];
  return (
    <section id="how" className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
      <FadeIn className="text-center">
        <SectionBadge>How It Works</SectionBadge>
        <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
          From recording to roadmap in{" "}
          <span className="gradient-text">minutes</span>
        </h2>
      </FadeIn>
      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <FadeIn key={s.n} delay={i * 0.08}>
            <GlassCard className="h-full">
              <div className="text-sm font-mono gradient-text">{s.n}</div>
              <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </GlassCard>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function AIShowcase() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
      <div className="grid gap-10 lg:grid-cols-2 items-center">
        <FadeIn>
          <SectionBadge>AI Analysis</SectionBadge>
          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            See exactly <span className="gradient-text">why</span> you got the
            offer — or didn't
          </h2>
          <p className="mt-4 text-muted-foreground">
            VerbaHire highlights the moments that made the difference, with
            citations from your transcript and concrete next steps.
          </p>
          <ul className="mt-6 space-y-3 text-sm">
            {[
              "Structured behavioral scoring (STAR completeness)",
              "System design depth across 12 domains",
              "Filler & pacing detection per minute",
              "Confidence and tone modeling",
            ].map((t) => (
              <li key={t} className="flex gap-2">
                <CheckCircle2 className="h-4 w-4 text-success mt-0.5 shrink-0" />
                {t}
              </li>
            ))}
          </ul>
        </FadeIn>
        <FadeIn delay={0.1}>
          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold">
                Live transcript analysis
              </div>
              <span className="text-xs text-muted-foreground">
                04:21 / 32:11
              </span>
            </div>
            <div className="space-y-3 text-sm">
              <Bubble
                who="Interviewer"
                text="Walk me through how you'd design a rate limiter."
              />
              <Bubble
                who="You"
                text="So, I'd probably start with — um — a token bucket per user, stored in Redis…"
                highlight="filler"
              />
              <Bubble
                who="AI"
                text="Strong structural opening. Two filler words detected. Consider stating constraints (QPS, distributed vs single-node) before solution."
              />
            </div>
          </GlassCard>
        </FadeIn>
      </div>
      <div className="mt-12 grid gap-4 sm:grid-cols-4">
        <StatCard
          label="Interviews Analyzed"
          value="12,840"
          hint="Last 30 days"
          icon={<Mic className="h-4 w-4" />}
        />
        <StatCard
          label="Avg. Score Lift"
          value="+18 pts"
          hint="After 3 sessions"
          icon={<Trophy className="h-4 w-4" />}
        />
        <StatCard
          label="Offer Rate"
          value="73%"
          hint="VerbaHire users"
          icon={<Star className="h-4 w-4" />}
        />
        <StatCard
          label="Languages"
          value="9"
          hint="Including ES, FR, DE"
          icon={<Sparkles className="h-4 w-4" />}
        />
      </div>
    </section>
  );
}

function Bubble({
  who,
  text,
  highlight,
}: {
  who: string;
  text: string;
  highlight?: string;
}) {
  const tone = who === "AI" ? "gradient-border" : "glass";
  return (
    <div className={`${tone} rounded-xl p-3`}>
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
        {who}
      </div>
      <div className="mt-1 text-foreground">{text}</div>
      {highlight && (
        <div className="mt-2 text-[10px] text-warning">Flag: {highlight}</div>
      )}
    </div>
  );
}

function Testimonials() {
  const items = [
    {
      name: "Priya S.",
      role: "SWE @ FAANG",
      quote:
        "I went from 3 rejections to 2 offers in 6 weeks. The technical gap detection was unreal.",
    },
    {
      name: "Marcus T.",
      role: "PM @ Series B",
      quote:
        "VerbaHire flagged that I never quantified impact. Fixing that changed every interview.",
    },
    {
      name: "Lena K.",
      role: "New Grad",
      quote:
        "The roadmap kept me focused. I knew exactly what to drill each week.",
    },
  ];
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
      <FadeIn className="text-center">
        <SectionBadge>Testimonials</SectionBadge>
        <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
          Loved by serious candidates
        </h2>
      </FadeIn>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {items.map((t, i) => (
          <FadeIn key={t.name} delay={i * 0.08}>
            <GlassCard className="h-full">
              <div className="flex gap-0.5 text-warning">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-3 text-sm">"{t.quote}"</p>
              <div className="mt-4 flex items-center gap-3">
                <div className="h-9 w-9 rounded-full gradient-brand" />
                <div>
                  <div className="text-sm font-medium">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </GlassCard>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function Pricing() {
  const tiers = [
    {
      name: "Starter",
      price: "$0",
      desc: "2 interviews / month",
      cta: "Get Started",
      features: ["AI transcript", "Basic scoring", "Email support"],
    },
    {
      name: "Pro",
      price: "$29",
      desc: "For serious job seekers",
      cta: "Start Pro",
      features: [
        "Unlimited interviews",
        "Deep technical analysis",
        "Improvement roadmap",
        "Priority queue",
      ],
      featured: true,
    },
    {
      name: "Team",
      price: "$99",
      desc: "Bootcamps & coaches",
      cta: "Contact Sales",
      features: [
        "10 seats included",
        "Shared library",
        "Cohort analytics",
        "Dedicated support",
      ],
    },
  ];
  return (
    <section id="pricing" className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
      <FadeIn className="text-center">
        <SectionBadge>Pricing</SectionBadge>
        <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
          Simple, candidate-friendly pricing
        </h2>
      </FadeIn>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {tiers.map((t, i) => (
          <FadeIn key={t.name} delay={i * 0.08}>
            <GlassCard
              className={`h-full ${t.featured ? "gradient-border glow" : ""}`}
            >
              {t.featured && (
                <div className="mb-3 inline-flex rounded-full gradient-brand px-2.5 py-0.5 text-[10px] font-medium text-white">
                  Most popular
                </div>
              )}
              <div className="text-sm text-muted-foreground">{t.name}</div>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-4xl font-bold">{t.price}</span>
                <span className="text-sm text-muted-foreground">/mo</span>
              </div>
              <div className="mt-1 text-sm text-muted-foreground">{t.desc}</div>
              <ul className="mt-5 space-y-2 text-sm">
                {t.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link to="/upload" className="mt-6 block">
                <GradientButton
                  variant={t.featured ? "primary" : "ghost"}
                  className="w-full"
                >
                  {t.cta}
                </GradientButton>
              </Link>
            </GlassCard>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    {
      q: "How private are my recordings?",
      a: "Recordings are encrypted at rest and deleted on request. We never use your data to train public models.",
    },
    {
      q: "What file formats are supported?",
      a: "MP3, WAV, M4A, MP4, MOV, and WEBM up to 2GB and 90 minutes.",
    },
    {
      q: "Do you support non-English interviews?",
      a: "Yes — 9 languages including Spanish, French, German, Portuguese, and Hindi.",
    },
    {
      q: "Can I export my reports?",
      a: "Pro plans can export PDF and JSON reports for sharing with mentors.",
    },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="mx-auto max-w-3xl px-4 sm:px-6 py-24">
      <FadeIn className="text-center">
        <SectionBadge>FAQ</SectionBadge>
        <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
          Questions, answered
        </h2>
      </FadeIn>
      <div className="mt-10 space-y-3">
        {faqs.map((f, i) => (
          <FadeIn key={f.q} delay={i * 0.05}>
            <GlassCard
              className="cursor-pointer"
              onClick={() => setOpen(open === i ? null : i)}
            >
              <div className="flex items-center justify-between">
                <div className="font-medium">{f.q}</div>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${open === i ? "rotate-180" : ""}`}
                />
              </div>
              {open === i && (
                <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
              )}
            </GlassCard>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
      <FadeIn>
        <div className="glass gradient-border glow rounded-3xl p-10 sm:p-16 text-center">
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Your next interview is{" "}
            <span className="gradient-text">your best</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Upload a recording in 30 seconds. Get a full report in under 3
            minutes.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to="/upload">
              <GradientButton>
                Analyze Interview <ArrowRight className="h-4 w-4" />
              </GradientButton>
            </Link>
            <Link to="/dashboard">
              <GradientButton variant="ghost">
                View Demo Dashboard
              </GradientButton>
            </Link>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
