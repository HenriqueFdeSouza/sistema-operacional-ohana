import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { ArrowRight, LockKeyhole, Waves } from "lucide-react";
import ohanaLogo from "@/assets/ohana-logo.webp";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [{ title: "Entrar — Ohana Operações" }],
  }),
  component: LoginPage,
});

function LoginPage() {
  const { login, session, ready } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (ready && session) navigate({ to: "/" });
  }, [ready, session, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const ok = await login(email, pass);
    setLoading(false);
    if (ok) {
      toast.success("Bem-vindo ao Ohana");
      navigate({ to: "/" });
    } else {
      toast.error("E-mail ou senha inválidos");
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-background p-4">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full bg-secondary/18 blur-3xl" />
        <div className="absolute -bottom-40 -right-20 h-[520px] w-[520px] rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute inset-y-0 left-0 hidden w-[44%] bg-sidebar lg:block" />
      </div>

      <div className="relative mx-auto grid min-h-[calc(100vh-2rem)] w-full max-w-[1240px] overflow-hidden rounded-[28px] border border-border/80 bg-card/80 shadow-[0_28px_80px_oklch(0.25_0.03_52/0.15)] backdrop-blur lg:grid-cols-[0.85fr_1.15fr]">
        <section className="relative hidden overflow-hidden bg-sidebar p-12 text-sidebar-foreground lg:flex lg:flex-col lg:justify-between">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,oklch(0.72_0.075_76/0.18),transparent_30rem)]" />
          <div className="relative inline-flex w-fit flex-col items-center rounded-2xl border border-white/15 bg-white/95 px-5 py-3 shadow-xl">
            <img src={ohanaLogo} alt="Ohana Beach Resort" className="h-[68px] w-auto object-contain" />
            <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.22em] text-[#31565c]">Operações</p>
          </div>

          <div className="relative max-w-md">
            <Waves className="mb-7 h-8 w-8 text-sidebar-primary/80" />
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-sidebar-primary/75">
              Gestão operacional
            </p>
            <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.04em]">
              Rotina organizada, informação no lugar certo.
            </h1>
            <p className="mt-5 max-w-sm text-sm leading-6 text-sidebar-foreground/60">
              Ambiente interno para registro e acompanhamento das operações do Ohana.
            </p>
          </div>

          <p className="relative text-xs text-sidebar-foreground/35">Uso interno · Beach Park</p>
        </section>

        <section className="flex items-center justify-center p-6 sm:p-10 lg:p-14">
          <div className="w-full max-w-[420px]">
            <div className="mb-9">
              <div className="mb-6 inline-flex rounded-2xl border border-border bg-white px-4 py-2 shadow-sm lg:hidden">
                <img src={ohanaLogo} alt="Ohana Beach Resort" className="h-[52px] w-auto object-contain" />
              </div>
              <p className="ohana-eyebrow mb-2">Acesso interno</p>
              <h2 className="font-display text-3xl font-extrabold tracking-[-0.035em] text-foreground">
                Bem-vindo ao Ohana
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Entre com suas credenciais para acessar o ambiente operacional.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email">E-mail</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu.email@empresa.com.br"
                  autoComplete="email"
                  required
                  className="h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pass">Senha</Label>
                <Input
                  id="pass"
                  type="password"
                  value={pass}
                  onChange={(e) => setPass(e.target.value)}
                  placeholder="Sua senha"
                  autoComplete="current-password"
                  required
                  className="h-11"
                />
              </div>
              <Button type="submit" disabled={loading} className="h-11 w-full shadow-md" size="lg">
                <LockKeyhole className="h-4 w-4" />
                {loading ? "Entrando..." : "Entrar"}
                {!loading && <ArrowRight className="ml-auto h-4 w-4" />}
              </Button>
            </form>

            <p className="mt-7 text-center text-xs text-muted-foreground">
              Acesso destinado exclusivamente à equipe autorizada.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
