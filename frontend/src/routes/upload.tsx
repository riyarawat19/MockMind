import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import {
  UploadCloud,
  FileAudio,
  FileVideo,
  CheckCircle2,
  Loader2,
  Trash2,
  Sparkles,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import {
  GlassCard,
  GradientButton,
  FadeIn,
  SectionBadge,
} from "@/components/ui-kit";

export const Route = createFileRoute("/upload")({
  head: () => ({
    meta: [
      { title: "Upload Interview — VerbaHire" },
      {
        name: "description",
        content:
          "Upload your mock interview recording and let VerbaHire analyze it.",
      },
    ],
  }),
  component: UploadPage,
});

type Item = {
  name: string;
  size: string;
  duration: string;
  status: "uploading" | "ready" | "processing";
  progress: number;
};

const initialRecent: Item[] = [
  {
    name: "Meta_System_Design_Round.mp4",
    size: "184 MB",
    duration: "42:11",
    status: "ready",
    progress: 100,
  },
  {
    name: "Stripe_Behavioral.mp3",
    size: "38 MB",
    duration: "28:04",
    status: "ready",
    progress: 100,
  },
  {
    name: "Datadog_Coding.wav",
    size: "112 MB",
    duration: "55:21",
    status: "processing",
    progress: 64,
  },
];

function UploadPage() {
  const [drag, setDrag] = useState(false);
  const [items, setItems] = useState<Item[]>(initialRecent);
  const [current, setCurrent] = useState<Item | null>(null);
  const navigate = useNavigate();

  const addFile = useCallback((file: File) => {
    const newItem: Item = {
      name: file.name,
      size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
      duration: "—",
      status: "uploading",
      progress: 0,
    };
    setCurrent(newItem);
    setItems((prev) => [newItem, ...prev]);
    let p = 0;
    const id = setInterval(() => {
      p += Math.random() * 15;
      if (p >= 100) {
        p = 100;
        clearInterval(id);
        setCurrent((c) => (c ? { ...c, progress: 100, status: "ready" } : c));
        setItems((prev) =>
          prev.map((it) =>
            it.name === file.name
              ? { ...it, progress: 100, status: "ready" }
              : it,
          ),
        );
      } else {
        setCurrent((c) => (c ? { ...c, progress: p } : c));
        setItems((prev) =>
          prev.map((it) =>
            it.name === file.name ? { ...it, progress: p } : it,
          ),
        );
      }
    }, 250);
  }, []);

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDrag(false);
    const f = e.dataTransfer.files?.[0];
    if (f) addFile(f);
  };

  return (
    <div>
      <Navbar />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-12">
        <FadeIn className="text-center">
          <SectionBadge>Upload</SectionBadge>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Upload your <span className="gradient-text">interview</span>
          </h1>
          <p className="mt-3 text-muted-foreground">
            Drop a file or browse. We'll handle the rest.
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <motion.label
            htmlFor="file"
            onDragOver={(e) => {
              e.preventDefault();
              setDrag(true);
            }}
            onDragLeave={() => setDrag(false)}
            onDrop={onDrop}
            className={`mt-10 block cursor-pointer rounded-3xl border-2 border-dashed p-12 text-center transition-all ${drag ? "border-primary bg-primary/10 glow" : "border-white/10 glass"}`}
            animate={{ scale: drag ? 1.01 : 1 }}
          >
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl gradient-brand glow">
              <UploadCloud className="h-8 w-8 text-white" />
            </div>
            <div className="mt-5 text-lg font-semibold">
              Drag and drop your interview
            </div>
            <div className="mt-1 text-sm text-muted-foreground">
              or click to browse — up to 2GB
            </div>
            <div className="mt-6 inline-flex gap-2 text-xs text-muted-foreground">
              <span className="glass rounded-full px-2 py-1">MP3</span>
              <span className="glass rounded-full px-2 py-1">WAV</span>
              <span className="glass rounded-full px-2 py-1">M4A</span>
              <span className="glass rounded-full px-2 py-1">MP4</span>
              <span className="glass rounded-full px-2 py-1">MOV</span>
            </div>
            <input
              id="file"
              type="file"
              accept="audio/*,video/*"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) addFile(f);
              }}
            />
          </motion.label>
        </FadeIn>

        {current && (
          <FadeIn>
            <GlassCard className="mt-6">
              <div className="flex items-center gap-4">
                <FileAudio className="h-6 w-6 text-primary" />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">
                    {current.name}
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                    <div
                      className="h-full gradient-brand transition-all"
                      style={{ width: `${current.progress}%` }}
                    />
                  </div>
                  <div className="mt-1 flex justify-between text-xs text-muted-foreground">
                    <span>
                      {current.status === "ready"
                        ? "Upload complete"
                        : "Uploading…"}
                    </span>
                    <span>{Math.round(current.progress)}%</span>
                  </div>
                </div>
              </div>
            </GlassCard>
          </FadeIn>
        )}

        <div className="mt-6 flex flex-wrap gap-3">
          <GradientButton onClick={() => navigate({ to: "/processing" })}>
            <Sparkles className="h-4 w-4" /> Generate Transcript
          </GradientButton>
          <Link to="/processing">
            <GradientButton variant="ghost">Upload Interview</GradientButton>
          </Link>
        </div>

        <FadeIn delay={0.15}>
          <h2 className="mt-14 text-xl font-semibold">Recent uploads</h2>
          <div className="mt-4 grid gap-3">
            {items.map((it, i) => (
              <GlassCard key={i} className="flex items-center gap-4">
                {it.name.match(/mp4|mov/i) ? (
                  <FileVideo className="h-6 w-6 text-primary shrink-0" />
                ) : (
                  <FileAudio className="h-6 w-6 text-primary shrink-0" />
                )}
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{it.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {it.duration} · {it.size}
                  </div>
                </div>
                <StatusPill status={it.status} progress={it.progress} />
                <button
                  className="text-muted-foreground hover:text-destructive"
                  aria-label="Remove"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </GlassCard>
            ))}
          </div>
        </FadeIn>
      </div>
    </div>
  );
}

function StatusPill({
  status,
  progress,
}: {
  status: Item["status"];
  progress: number;
}) {
  if (status === "ready")
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-success/15 px-2.5 py-1 text-xs text-success">
        <CheckCircle2 className="h-3 w-3" />
        Ready
      </span>
    );
  if (status === "processing")
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-2.5 py-1 text-xs text-primary">
        <Loader2 className="h-3 w-3 animate-spin" />
        {Math.round(progress)}%
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-xs">
      <Loader2 className="h-3 w-3 animate-spin" />
      Uploading
    </span>
  );
}
