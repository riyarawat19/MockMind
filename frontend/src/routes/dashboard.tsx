import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  TrendingUp, MessageSquareText, Code2, ListChecks, FileText, Download, Share2, CheckCircle2, AlertTriangle, Sparkles,
} from "lucide-react";
import {
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, CartesianGrid,
} from "recharts";
import { DashboardShell } from "@/components/DashboardSidebar";
import { GlassCard, GradientButton, ProgressRing, StatCard, FadeIn, SectionBadge } from "@/components/ui-kit";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — VerbaHire" }] }),
  component: Dashboard,
});

const radarData = [
  { area: "Communication", v: 88 },
  { area: "Technical", v: 79 },
  { area: "Confidence", v: 91 },
  { area: "Clarity", v: 84 },
  { area: "Structure", v: 76 },
  { area: "Depth", v: 82 },
];

const breakdownData = [
  { name: "STAR", score: 82 },
  { name: "Sys Design", score: 71 },
  { name: "Algorithms", score: 86 },
  { name: "Comms", score: 88 },
  { name: "Tone", score: 91 },
  { name: "Pacing", score: 74 },
];

const trendData = [
  { week: "W1", score: 62 },
  { week: "W2", score: 68 },
  { week: "W3", score: 74 },
  { week: "W4", score: 79 },
  { week: "W5", score: 83 },
  { week: "W6", score: 85 },
];

function Dashboard() {
  return (
    <DashboardShell>
      <div className="px-4 sm:px-8 py-8 max-w-7xl mx-auto">
        <FadeIn>
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 sm:flex sm:items-end sm:justify-between">
            <div className="min-w-0">
              <SectionBadge>Latest Report</SectionBadge>
              <h1 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight truncate">Meta · System Design Round</h1>
              <p className="mt-1 text-sm text-muted-foreground">Analyzed 42 min · Today, 10:24 AM</p>
            </div>
            <div className="flex shrink-0 gap-2">
              <GradientButton variant="ghost"><Share2 className="h-4 w-4" />Share</GradientButton>
              <GradientButton><Download className="h-4 w-4" />Export PDF</GradientButton>
            </div>
          </div>
        </FadeIn>

        {/* Top — Score */}
        <FadeIn delay={0.05}>
          <GlassCard id="reports" className="mt-8 gradient-border glow grid gap-6 md:grid-cols-[auto_1fr] items-center">
            <ProgressRing value={85} label="Hiring Readiness" />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 w-full">
              {[
                { label: "Communication", v: 88 },
                { label: "Technical", v: 79 },
                { label: "Confidence", v: 91 },
                { label: "Clarity", v: 84 },
              ].map((s) => (
                <div key={s.label} className="glass rounded-xl p-4">
                  <div className="text-xs text-muted-foreground">{s.label}</div>
                  <CountUp value={s.v} className="mt-1 text-2xl font-semibold" />
                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                    <motion.div className="h-full gradient-brand" initial={{ width: 0 }} animate={{ width: `${s.v}%` }} transition={{ duration: 1 }} />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </FadeIn>

        {/* Stats */}
        <div className="mt-6 grid gap-4 sm:grid-cols-4">
          <StatCard label="Total Interviews" value={24} hint="+3 this week" icon={<FileText className="h-4 w-4" />} />
          <StatCard label="Avg Score" value="81" hint="+6 vs last month" icon={<TrendingUp className="h-4 w-4" />} />
          <StatCard label="Filler Words" value="0.6/min" hint="-42% improvement" icon={<MessageSquareText className="h-4 w-4" />} />
          <StatCard label="Tech Coverage" value="78%" hint="System design ↑" icon={<Code2 className="h-4 w-4" />} />
        </div>

        {/* Charts */}
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          <FadeIn>
            <GlassCard className="h-full">
              <div className="mb-2 text-sm font-semibold">Skill Radar</div>
              <ResponsiveContainer width="100%" height={260}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="rgba(255,255,255,0.08)" />
                  <PolarAngleAxis dataKey="area" tick={{ fill: "rgba(255,255,255,0.6)", fontSize: 11 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar dataKey="v" stroke="oklch(0.65 0.22 295)" fill="oklch(0.65 0.22 295)" fillOpacity={0.35} />
                </RadarChart>
              </ResponsiveContainer>
            </GlassCard>
          </FadeIn>
          <FadeIn delay={0.05}>
            <GlassCard className="h-full">
              <div className="mb-2 text-sm font-semibold">Skill Breakdown</div>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={breakdownData}>
                  <defs>
                    <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.65 0.22 295)" />
                      <stop offset="100%" stopColor="oklch(0.6 0.2 250)" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="name" tick={{ fill: "rgba(255,255,255,0.6)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: "rgba(20,20,30,0.9)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12 }} />
                  <Bar dataKey="score" fill="url(#barGrad)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </GlassCard>
          </FadeIn>
          <FadeIn delay={0.1}>
            <GlassCard className="h-full">
              <div className="mb-2 text-sm font-semibold">Progress Trend</div>
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={trendData}>
                  <CartesianGrid stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="week" tick={{ fill: "rgba(255,255,255,0.6)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 11 }} axisLine={false} tickLine={false} domain={[40, 100]} />
                  <Tooltip contentStyle={{ background: "rgba(20,20,30,0.9)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12 }} />
                  <Line type="monotone" dataKey="score" stroke="oklch(0.65 0.22 295)" strokeWidth={3} dot={{ fill: "oklch(0.6 0.2 250)", r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </GlassCard>
          </FadeIn>
        </div>

        {/* Analysis sections */}
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <AnalysisCard
            tone="success"
            icon={<CheckCircle2 className="h-5 w-5" />}
            title="What You Did Well"
            items={[
              "Strong opening structure — restated the problem before diving in.",
              "Used concrete numbers (10k QPS, p99 < 50ms) when discussing scale.",
              "Asked clarifying questions about read/write ratio early on.",
            ]}
          />
          <AnalysisCard
            tone="warning"
            icon={<MessageSquareText className="h-5 w-5" />}
            title="Communication Improvements"
            items={[
              "24 filler words detected — aim for under 8 in a 40-minute round.",
              "Pacing slowed in minute 18–22; consider summarizing every 3 minutes.",
              "Use 'I' instead of 'we' when describing your own contributions.",
            ]}
          />
          <AnalysisCard
            tone="warning"
            icon={<AlertTriangle className="h-5 w-5" />}
            title="Technical Gaps"
            items={[
              "Quorum vs. eventual consistency tradeoffs not addressed.",
              "Didn't mention idempotency keys when discussing retries.",
              "Light on capacity estimation — derive storage from QPS × avg size × retention.",
            ]}
          />
          <AnalysisCard
            tone="primary"
            icon={<ListChecks className="h-5 w-5" />}
            title="Personalized Next Steps"
            items={[
              "Drill: 3 system design rounds focusing on consistency models (this week).",
              "Watch: 'Designing Data-Intensive Applications' ch. 5–7.",
              "Mock: schedule a 45-min round on multi-region replication.",
            ]}
          />
        </div>

        {/* AI Summary */}
        <FadeIn delay={0.1}>
          <GlassCard className="mt-6 gradient-border">
            <div className="flex items-center gap-2 text-sm font-semibold"><Sparkles className="h-4 w-4 text-primary" /> AI Executive Summary</div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Strong communication baseline with confident delivery and good structural habits. The round was held back by gaps
              in distributed-systems vocabulary and missing capacity estimation. With 2–3 focused sessions on consistency models
              and an explicit drill for filler-word reduction, projected hiring readiness improves from <span className="text-foreground font-medium">85</span> to <span className="gradient-text font-semibold">93</span> within four weeks.
            </p>
          </GlassCard>
        </FadeIn>
      </div>
    </DashboardShell>
  );
}

function AnalysisCard({ title, items, tone, icon }: { title: string; items: string[]; tone: "success" | "warning" | "primary"; icon: React.ReactNode }) {
  const tones = {
    success: "text-success bg-success/15",
    warning: "text-warning bg-warning/15",
    primary: "text-primary bg-primary/15",
  };
  return (
    <FadeIn>
      <GlassCard className="h-full">
        <div className="flex items-center gap-3">
          <div className={`grid h-9 w-9 place-items-center rounded-xl ${tones[tone]}`}>{icon}</div>
          <h3 className="font-semibold">{title}</h3>
        </div>
        <ul className="mt-4 space-y-2.5 text-sm">
          {items.map((it) => (
            <li key={it} className="flex gap-2 text-muted-foreground"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full gradient-brand" /><span className="text-foreground/90">{it}</span></li>
          ))}
        </ul>
      </GlassCard>
    </FadeIn>
  );
}

function CountUp({ value, className }: { value: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <motion.span
        initial={{ "--n": 0 } as never}
        animate={{ "--n": value } as never}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        {value}
      </motion.span>
      <span className="text-sm text-muted-foreground">/100</span>
    </motion.div>
  );
}
