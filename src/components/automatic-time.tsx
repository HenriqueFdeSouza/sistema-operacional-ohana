import { Clock3, ShieldCheck } from "lucide-react";

interface AutomaticTimeProps {
  label?: string;
  description?: string;
}

export function AutomaticTime({
  label = "Horário registrado automaticamente",
  description = "Registrado no momento da operação",
}: AutomaticTimeProps) {
  return (
    <div className="rounded-xl border border-primary/15 bg-accent/30 px-3.5 py-3">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-card text-primary shadow-sm ring-1 ring-primary/10">
          <Clock3 className="h-4 w-4" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className="text-sm font-medium text-foreground">{label}</p>
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-success" aria-hidden="true" />
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>
        </div>
      </div>
    </div>
  );
}
