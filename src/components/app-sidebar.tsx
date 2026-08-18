import { Link, useLocation } from "@tanstack/react-router";
import {
  Radio,
  KeyRound,
  ShieldCheck,
  Wrench,
  Hotel,
  ShoppingCart,
  Car,
  Lock,
  LogOut,
  LayoutDashboard,
  FileText,
  Snowflake,
  Users,
  Briefcase,
  Crown,
  Fingerprint,
} from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";
import ohanaLogo from "@/assets/ohana-logo.webp";

const NAV = [
  { to: "/", label: "Painel", icon: LayoutDashboard },
  { to: "/radios", label: "Rádios", icon: Radio },
  { to: "/chaves", label: "Chaves", icon: KeyRound },
  { to: "/ccr", label: "CCR", icon: ShieldCheck },
  { to: "/pcp", label: "PCP", icon: ShoppingCart },
  { to: "/veiculos", label: "Veículos", icon: Car },
  { to: "/armarios", label: "Armários", icon: Lock },
  { to: "/seguranca-operacional", label: "Seg. Operacional", icon: ShieldCheck },
  { to: "/resumo-plantao", label: "Resumo Plantão", icon: FileText },
] as const;

const NAV_MESTRAS = [
  { to: "/mestras-ohana", label: "Mestras Ohana", icon: Crown },
  { to: "/mestras-seguranca", label: "Mestras Segurança", icon: ShieldCheck },
  { to: "/mestras-frigobar", label: "Mestras Frigobar", icon: Snowflake },
  { to: "/mestras-recepcao", label: "Mestras Recepção", icon: Hotel },
  { to: "/mestras-manutencao", label: "Mestras Manut.", icon: Wrench },
  { to: "/mestras-governanca", label: "Mestras Governança", icon: Fingerprint },
  { to: "/mestras-prestadores", label: "Prestadores", icon: Briefcase },
  { to: "/mestras-colaboradores", label: "Colaboradores", icon: Users },
] as const;

export function AppSidebar() {
  const location = useLocation();
  const { session, logout } = useAuth();

  const itemClass = (active: boolean) =>
    cn(
      "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
      active
        ? "bg-sidebar-primary/10 text-sidebar-primary shadow-[inset_0_0_0_1px_oklch(0.79_0.067_76/0.16)]"
        : "text-sidebar-foreground/70 hover:bg-sidebar-accent/70 hover:text-sidebar-foreground",
    );

  return (
    <aside className="hidden md:flex md:w-[272px] md:flex-col bg-sidebar text-sidebar-foreground border-r border-sidebar-border shadow-[8px_0_32px_oklch(0.2_0.02_52/0.06)]">
      <div className="px-5 pt-5 pb-5 border-b border-sidebar-border/80">
        <div className="rounded-2xl border border-sidebar-border/80 bg-white/95 px-4 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.10)]">
          <div className="flex items-center justify-center">
            <img
              src={ohanaLogo}
              alt="Ohana Beach Resort"
              className="h-[58px] w-auto object-contain"
            />
          </div>
          <div className="mt-1.5 flex items-center justify-center gap-2">
            <span className="h-px w-7 bg-sidebar-primary/70" />
            <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#31565c]">
              Operações
            </p>
            <span className="h-px w-7 bg-sidebar-primary/70" />
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <div className="px-3 pb-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-sidebar-foreground/35">
            Operação
          </p>
        </div>

        {NAV.map(({ to, label, icon: Icon }) => {
          const active = location.pathname === to || (to !== "/" && location.pathname.startsWith(to));
          return (
            <Link key={to} to={to} className={itemClass(active)}>
              {active && <span className="absolute left-0 h-5 w-[3px] rounded-full bg-sidebar-primary" />}
              <Icon className={cn("h-[17px] w-[17px] transition-colors", active ? "text-sidebar-primary" : "text-sidebar-foreground/55 group-hover:text-sidebar-foreground")} />
              <span>{label}</span>
            </Link>
          );
        })}

        <div className="pt-5 pb-2 px-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-sidebar-foreground/35">
            Chaves mestras
          </p>
        </div>

        {NAV_MESTRAS.map(({ to, label, icon: Icon }) => {
          const active = location.pathname.startsWith(to);
          return (
            <Link key={to} to={to} className={itemClass(active)}>
              {active && <span className="absolute left-0 h-5 w-[3px] rounded-full bg-sidebar-primary" />}
              <Icon className={cn("h-[17px] w-[17px] transition-colors", active ? "text-sidebar-primary" : "text-sidebar-foreground/55 group-hover:text-sidebar-foreground")} />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mx-3 mb-3 rounded-2xl border border-sidebar-border bg-sidebar-accent/35 p-3">
        <div className="mb-2 px-1">
          <p className="text-[10px] uppercase tracking-[0.14em] text-sidebar-foreground/40">Sessão ativa</p>
          <p className="mt-1 truncate text-sm font-semibold text-sidebar-foreground">{session?.user}</p>
        </div>
        <button
          onClick={logout}
          className="w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-sidebar-foreground/65 transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground"
        >
          <LogOut className="h-4 w-4" />
          Encerrar sessão
        </button>
      </div>
    </aside>
  );
}
