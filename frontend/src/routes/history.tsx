import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, Filter, ArrowUpDown, ExternalLink } from "lucide-react";
import { DashboardShell } from "@/components/DashboardSidebar";
import {
  GlassCard,
  GradientButton,
  FadeIn,
  SectionBadge,
} from "@/components/ui-kit";

export const Route = createFileRoute("/history")({
  head: () => ({ meta: [{ title: "Interview History — VerbaHire" }] }),
  component: HistoryPage,
});

type Row = {
  name: string;
  date: string;
  score: number;
  status: "Completed" | "Processing" | "Failed";
  company: string;
};
const ROWS: Row[] = [
  {
    name: "System Design Round",
    company: "Meta",
    date: "Today",
    score: 85,
    status: "Completed",
  },
  {
    name: "Behavioral Interview",
    company: "Stripe",
    date: "Yesterday",
    score: 92,
    status: "Completed",
  },
  {
    name: "Coding Round",
    company: "Datadog",
    date: "2d ago",
    score: 78,
    status: "Processing",
  },
  {
    name: "PM Case",
    company: "Notion",
    date: "5d ago",
    score: 81,
    status: "Completed",
  },
  {
    name: "Frontend Deep Dive",
    company: "Vercel",
    date: "1w ago",
    score: 88,
    status: "Completed",
  },
  {
    name: "Distributed Systems",
    company: "Snowflake",
    date: "2w ago",
    score: 74,
    status: "Completed",
  },
  {
    name: "Culture Fit",
    company: "Linear",
    date: "3w ago",
    score: 90,
    status: "Completed",
  },
  {
    name: "ML System Design",
    company: "OpenAI",
    date: "1mo ago",
    score: 0,
    status: "Failed",
  },
];

function HistoryPage() {
  const [q, setQ] = useState("");
  const [sortAsc, setSortAsc] = useState(false);
  const rows = useMemo(() => {
    const filtered = ROWS.filter((r) =>
      `${r.name} ${r.company}`.toLowerCase().includes(q.toLowerCase()),
    );
    return [...filtered].sort((a, b) =>
      sortAsc ? a.score - b.score : b.score - a.score,
    );
  }, [q, sortAsc]);

  return (
    <DashboardShell>
      <div className="px-4 sm:px-8 py-8 max-w-7xl mx-auto">
        <FadeIn>
          <SectionBadge>History</SectionBadge>
          <h1 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
            Interview <span className="gradient-text">History</span>
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Every interview you've analyzed, in one place.
          </p>
        </FadeIn>

        <FadeIn delay={0.05}>
          <GlassCard className="mt-8 p-3">
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search interviews or companies…"
                  className="w-full rounded-lg bg-white/5 border border-white/5 pl-9 pr-3 py-2 text-sm outline-none focus:border-primary"
                />
              </div>
              <button className="inline-flex items-center gap-2 rounded-lg bg-white/5 border border-white/5 px-3 py-2 text-sm hover:bg-white/10">
                <Filter className="h-4 w-4" />
                Filter
              </button>
              <button
                onClick={() => setSortAsc(!sortAsc)}
                className="inline-flex items-center gap-2 rounded-lg bg-white/5 border border-white/5 px-3 py-2 text-sm hover:bg-white/10"
              >
                <ArrowUpDown className="h-4 w-4" />
                Sort by Score
              </button>
            </div>
          </GlassCard>
        </FadeIn>

        <FadeIn delay={0.1}>
          <GlassCard className="mt-4 p-0 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs uppercase text-muted-foreground border-b border-white/5">
                    <th className="px-5 py-3 font-medium">Interview</th>
                    <th className="px-5 py-3 font-medium">Date</th>
                    <th className="px-5 py-3 font-medium">Score</th>
                    <th className="px-5 py-3 font-medium">Status</th>
                    <th className="px-5 py-3 font-medium text-right">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr
                      key={r.name + r.company}
                      className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors"
                    >
                      <td className="px-5 py-4">
                        <div className="font-medium">{r.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {r.company}
                        </div>
                      </td>
                      <td className="px-5 py-4 text-muted-foreground">
                        {r.date}
                      </td>
                      <td className="px-5 py-4">
                        {r.status === "Failed" ? (
                          <span className="text-muted-foreground">—</span>
                        ) : (
                          <div className="flex items-center gap-2">
                            <span className="font-semibold gradient-text">
                              {r.score}
                            </span>
                            <div className="h-1.5 w-20 overflow-hidden rounded-full bg-white/5">
                              <div
                                className="h-full gradient-brand"
                                style={{ width: `${r.score}%` }}
                              />
                            </div>
                          </div>
                        )}
                      </td>
                      <td className="px-5 py-4">
                        <StatusBadge s={r.status} />
                      </td>
                      <td className="px-5 py-4 text-right">
                        <Link
                          to="/dashboard"
                          className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
                        >
                          View Report <ExternalLink className="h-3 w-3" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </FadeIn>

        <div className="mt-6 flex justify-center">
          <Link to="/upload">
            <GradientButton>Upload Another Interview</GradientButton>
          </Link>
        </div>
      </div>
    </DashboardShell>
  );
}

function StatusBadge({ s }: { s: Row["status"] }) {
  const map = {
    Completed: "bg-success/15 text-success",
    Processing: "bg-primary/15 text-primary",
    Failed: "bg-destructive/15 text-destructive",
  };
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs ${map[s]}`}
    >
      {s}
    </span>
  );
}
