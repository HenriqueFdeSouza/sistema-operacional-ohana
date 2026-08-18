import { useEffect, useState } from "react";
import { Clock3 } from "lucide-react";

interface TopBarProps {
  title: string;
  description?: string;
  actions?: React.ReactNode;
}

function formatDate(d: Date) {
  return d.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function formatTime(d: Date) {
  return d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}

export function TopBar({ title, description, actions }: TopBarProps) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <header className="relative sticky top-0 z-20 border-b border-border/80 bg-card/95 px-6 py-4 shadow-[0_5px_18px_rgba(45,35,28,0.035)] backdrop-blur-xl supports-[backdrop-filter]:bg-card/88">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0">
          <p className="ohana-eyebrow mb-1.5">Ohana · Operações</p>
          <h1 className="font-display text-[26px] font-extrabold leading-tight text-foreground">{title}</h1>
          {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
        </div>

        <div className="flex items-center gap-3">
          {actions}
          <div className="hidden sm:flex items-center gap-3 rounded-xl border border-border bg-background/65 px-3.5 py-2 shadow-[0_1px_2px_oklch(0.2_0.02_52/0.03)]">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/70 text-primary">
              <Clock3 className="h-4 w-4" />
            </div>
            <div className="leading-tight">
              <div className="text-xs font-semibold capitalize text-foreground">{formatDate(now)}</div>
              <div className="mt-0.5 text-[11px] font-medium tabular-nums text-muted-foreground">{formatTime(now)}</div>
            </div>
          </div>
        </div>
      </div>
      <div className="ohana-brand-rule absolute inset-x-0 bottom-0 h-[2px] opacity-65" />
    </header>
  );
}
