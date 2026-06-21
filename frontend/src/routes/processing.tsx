import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, Sparkles } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { GlassCard, GradientButton } from "@/components/ui-kit";

export const Route = createFileRoute("/processing")({
  head: () => ({ meta: [{ title: "Analyzing… — VerbaHire" }] }),
  component: ProcessingPage,
});

const STEPS = [
  "Upload Complete",
  "Transcript Generated",
  "AI Analysis Running",
  "Building Recommendations",
];

function ProcessingPage() {
  const [step, setStep] = useState(1);
  const [progress, setProgress] = useState(8);
  const navigate = useNavigate();

  useEffect(() => {
    const id = setInterval(() => {
      setProgress((p) => {
        const next = Math.min(100, p + Math.random() * 6);
        return next;
      });
    }, 350);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (progress > 30 && step < 2) setStep(2);
    if (progress > 65 && step < 3) setStep(3);
    if (progress >= 100 && step < 4) setStep(4);
    if (progress >= 100) {
      const t = setTimeout(() => navigate({ to: "/dashboard" }), 1200);
      return () => clearTimeout(t);
    }
  }, [progress, step, navigate]);

  return (
    <div>
      <Navbar />
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-2xl place-items-center px-4 py-12">
        <GlassCard className="w-full gradient-border glow text-center">
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 6, repeat: Infinity, ease: "linear" }} className="mx-auto grid h-16 w-16 place-items-center rounded-2xl gradient-brand">
            <Sparkles className="h-7 w-7 text-white" />
          </motion.div>
          <h1 className="mt-6 text-2xl font-bold tracking-tight">Analyzing your interview</h1>
          <p className="mt-1 text-sm text-muted-foreground">Estimated time remaining: {Math.max(1, Math.round((100 - progress) / 12))}s</p>

          <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-white/5">
            <motion.div className="h-full gradient-brand" animate={{ width: `${progress}%` }} transition={{ ease: "easeOut" }} />
          </div>
          <div className="mt-1 text-right text-xs text-muted-foreground">{Math.round(progress)}%</div>

          <ul className="mt-8 space-y-3 text-left">
            {STEPS.map((s, i) => {
              const done = i < step;
              const active = i === step && step < STEPS.length;
              return (
                <li key={s} className="flex items-center gap-3">
                  {done ? <CheckCircle2 className="h-5 w-5 text-success" /> : active ? <Loader2 className="h-5 w-5 animate-spin text-primary" /> : <div className="h-5 w-5 rounded-full border border-white/10" />}
                  <span className={done ? "text-foreground" : active ? "text-foreground" : "text-muted-foreground"}>{s}</span>
                </li>
              );
            })}
          </ul>

          {progress >= 100 && (
            <div className="mt-8">
              <GradientButton onClick={() => navigate({ to: "/dashboard" })}>View Report</GradientButton>
            </div>
          )}
        </GlassCard>
      </div>
    </div>
  );
}
