import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { User, Bell, Palette, Shield, Sun, Moon, Check } from "lucide-react";
import { DashboardShell } from "@/components/DashboardSidebar";
import { GlassCard, GradientButton, FadeIn, SectionBadge } from "@/components/ui-kit";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings — VerbaHire" }] }),
  component: SettingsPage,
});

function SettingsPage() {
  const [tab, setTab] = useState<"profile" | "notifications" | "appearance" | "security">("profile");
  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "security", label: "Security", icon: Shield },
  ] as const;

  return (
    <DashboardShell>
      <div className="px-4 sm:px-8 py-8 max-w-5xl mx-auto">
        <FadeIn>
          <SectionBadge>Settings</SectionBadge>
          <h1 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">Account <span className="gradient-text">Settings</span></h1>
        </FadeIn>

        <div className="mt-8 grid gap-6 md:grid-cols-[220px_1fr]">
          <GlassCard className="p-2 h-fit">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all ${tab === t.id ? "gradient-brand text-white" : "text-muted-foreground hover:bg-white/5 hover:text-foreground"}`}
              >
                <t.icon className="h-4 w-4" /> {t.label}
              </button>
            ))}
          </GlassCard>
          <div>
            {tab === "profile" && <ProfileTab />}
            {tab === "notifications" && <NotificationsTab />}
            {tab === "appearance" && <AppearanceTab />}
            {tab === "security" && <SecurityTab />}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}

function Field({ label, type = "text", defaultValue }: { label: string; type?: string; defaultValue?: string }) {
  return (
    <label className="block">
      <span className="text-xs text-muted-foreground">{label}</span>
      <input type={type} defaultValue={defaultValue} className="mt-1.5 w-full rounded-lg bg-white/5 border border-white/5 px-3 py-2 text-sm outline-none focus:border-primary" />
    </label>
  );
}

function ProfileTab() {
  return (
    <FadeIn>
      <GlassCard>
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-2xl gradient-brand glow" />
          <div>
            <div className="font-semibold">Alex Morgan</div>
            <div className="text-sm text-muted-foreground">alex@verbahire.com · Pro plan</div>
          </div>
          <div className="ml-auto"><GradientButton variant="ghost">Change avatar</GradientButton></div>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Field label="Full name" defaultValue="Alex Morgan" />
          <Field label="Email" type="email" defaultValue="alex@verbahire.com" />
          <Field label="Target role" defaultValue="Senior Backend Engineer" />
          <Field label="Years experience" defaultValue="6" />
        </div>
        <div className="mt-6"><GradientButton>Save changes</GradientButton></div>
      </GlassCard>
    </FadeIn>
  );
}

function NotificationsTab() {
  const items = [
    { label: "Analysis complete", desc: "Email me when my interview report is ready." },
    { label: "Weekly summary", desc: "A digest of my interview performance every Monday." },
    { label: "Product updates", desc: "New features and improvements." },
  ];
  return (
    <FadeIn>
      <GlassCard className="space-y-4">
        {items.map((i) => <Toggle key={i.label} label={i.label} desc={i.desc} />)}
      </GlassCard>
    </FadeIn>
  );
}

function Toggle({ label, desc }: { label: string; desc: string }) {
  const [on, setOn] = useState(true);
  return (
    <div className="flex items-start justify-between gap-4 py-2">
      <div>
        <div className="font-medium">{label}</div>
        <div className="text-sm text-muted-foreground">{desc}</div>
      </div>
      <button onClick={() => setOn(!on)} className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${on ? "gradient-brand" : "bg-white/10"}`}>
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${on ? "left-[22px]" : "left-0.5"}`} />
      </button>
    </div>
  );
}

function AppearanceTab() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  useEffect(() => {
    document.documentElement.classList.toggle("light", theme === "light");
  }, [theme]);
  return (
    <FadeIn>
      <GlassCard>
        <div className="font-semibold">Theme</div>
        <p className="mt-1 text-sm text-muted-foreground">Choose how VerbaHire looks to you.</p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          {(["dark", "light"] as const).map((t) => (
            <button key={t} onClick={() => setTheme(t)} className={`relative rounded-xl border p-4 text-left transition-all ${theme === t ? "border-primary gradient-border" : "border-white/5 hover:border-white/15"}`}>
              <div className="flex items-center gap-2">
                {t === "dark" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
                <span className="font-medium capitalize">{t}</span>
                {theme === t && <Check className="ml-auto h-4 w-4 text-primary" />}
              </div>
              <div className={`mt-3 h-16 rounded-lg ${t === "dark" ? "bg-gradient-to-br from-zinc-900 to-zinc-800" : "bg-gradient-to-br from-white to-zinc-100"}`} />
            </button>
          ))}
        </div>
      </GlassCard>
    </FadeIn>
  );
}

function SecurityTab() {
  return (
    <FadeIn>
      <GlassCard className="space-y-5">
        <div>
          <div className="font-semibold">Change password</div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Field label="Current password" type="password" />
            <Field label="New password" type="password" />
          </div>
          <div className="mt-4"><GradientButton>Update password</GradientButton></div>
        </div>
        <div className="border-t border-white/5 pt-5">
          <div className="font-semibold">Two-factor authentication</div>
          <p className="mt-1 text-sm text-muted-foreground">Add an extra layer of security to your account.</p>
          <div className="mt-3"><GradientButton variant="ghost">Enable 2FA</GradientButton></div>
        </div>
      </GlassCard>
    </FadeIn>
  );
}
