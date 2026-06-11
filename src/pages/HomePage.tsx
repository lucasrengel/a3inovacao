import {
  Target,
  BadgeCheck,
  CalendarDays,
  CircleDollarSign,
  Sparkles,
  TrendingUp,
  Clock3,
  CheckCircle2,
  FileText,
  AlertTriangle,
  Lightbulb,
  Trophy,
  ArrowRight,
  Wallet,
  HeartPulse,
} from "lucide-react";
import { useStore } from "../store/AppStore";
import { Card, Button, Badge, ProgressBar, IconBadge, SectionHeader, cn } from "../components/ui";
import { currency } from "../lib/format";
import type { Tone } from "../components/ui";

const insights: { tone: Tone; icon: typeof AlertTriangle; title: string; text: string }[] = [
  {
    tone: "danger",
    icon: AlertTriangle,
    title: "Risco de evasão detectado",
    text: "Queda de rendimento em Estrutura de Dados. A IA sugere monitoria personalizada semanal.",
  },
  {
    tone: "warning",
    icon: Lightbulb,
    title: "Plano inteligente de formação",
    text: "Reorganizando sua grade, você pode concluir o curso 1 semestre antes.",
  },
  {
    tone: "success",
    icon: Trophy,
    title: "Oportunidade acadêmica",
    text: "Nova vaga de iniciação científica compatível com seu desempenho.",
  },
];

export function HomePage() {
  const { student, disciplines, navigate, emitDocument } = useStore();

  const completed = disciplines.filter((d) => d.status === "completed").length;
  const inProgress = disciplines.filter((d) => d.status === "in_progress");
  const progress = Math.round((student.credits / student.totalCredits) * 100);
  const remainingSemesters = Math.ceil((student.totalCredits - student.credits) / 18);

  const stats: {
    label: string;
    value: string;
    icon: typeof Target;
    tone: Tone;
    hint: string;
  }[] = [
    { label: "CRA", value: student.cra.toFixed(1), icon: Target, tone: "brand", hint: "Excelente desempenho" },
    { label: "Créditos", value: String(student.credits), icon: BadgeCheck, tone: "info", hint: `de ${student.totalCredits} integralizados` },
    { label: "Presença", value: `${student.attendance}%`, icon: CalendarDays, tone: "success", hint: "Acima da média da turma" },
    { label: "Financeiro", value: "Regular", icon: CircleDollarSign, tone: "success", hint: "Sem pendências" },
  ];

  const miniStats: { value: string; label: string; icon: typeof Clock3; tone: Tone }[] = [
    { value: String(remainingSemesters), label: "Semestres restantes", icon: Clock3, tone: "warning" },
    { value: String(student.totalCredits - student.credits), label: "Créditos pendentes", icon: FileText, tone: "info" },
    { value: String(completed), label: "Disciplinas concluídas", icon: CheckCircle2, tone: "success" },
    { value: "92%", label: "Chance de conclusão", icon: TrendingUp, tone: "brand" },
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* HERO */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-brand-600 to-indigo-700 p-7 text-white shadow-xl shadow-brand-900/20 sm:p-9 xl:col-span-2">
          <div className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 right-24 h-40 w-40 rounded-full bg-indigo-300/20 blur-3xl" />

          <div className="relative space-y-6">
            <div>
              <Badge solid tone="brand" className="bg-white/15 backdrop-blur">
                <Sparkles size={14} /> IA contextual ativa
              </Badge>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Olá, {student.name.split(" ")[0]} 👋
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-white/80 sm:text-base">
                Seu assistente acadêmico já analisou desempenho, pendências e oportunidades em tempo real.
                Você está a <span className="font-semibold text-white">{remainingSemesters} semestres</span> da formatura.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button variant="secondary" icon={Sparkles} onClick={() => navigate("assistant")}>
                Conversar com IA
              </Button>
              <Button
                variant="primary"
                icon={TrendingUp}
                className="bg-white/15 shadow-none ring-1 ring-white/25 hover:bg-white/25"
                onClick={() => navigate("simulation")}
              >
                Simular formação
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 md:grid-cols-4">
              {stats.map((s) => {
                const Icon = s.icon;
                return (
                  <div
                    key={s.label}
                    className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-md"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <p className="text-xs text-white/70">{s.label}</p>
                      <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/15">
                        <Icon size={16} />
                      </span>
                    </div>
                    <p className="text-2xl font-bold">{s.value}</p>
                    <p className="mt-1 text-[11px] text-white/60">{s.hint}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* AI insights */}
        <Card className="p-6">
          <SectionHeader
            title="Insights da IA"
            subtitle="Análises automáticas em tempo real"
            action={<IconBadge icon={Sparkles} tone="brand" />}
          />
          <div className="mt-5 space-y-3">
            {insights.map((c) => {
              const Icon = c.icon;
              return (
                <div
                  key={c.title}
                  className={cn(
                    "rounded-2xl p-4 ring-1 ring-inset transition-colors",
                    c.tone === "danger" && "bg-rose-50 ring-rose-100",
                    c.tone === "warning" && "bg-amber-50 ring-amber-100",
                    c.tone === "success" && "bg-emerald-50 ring-emerald-100",
                  )}
                >
                  <div className="flex items-start gap-3">
                    <IconBadge icon={Icon} tone={c.tone} className="h-9 w-9" size={16} />
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900">{c.title}</h4>
                      <p className="mt-0.5 text-sm text-slate-600">{c.text}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </section>

      {/* PROGRESS + QUICK */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <Card className="p-6 xl:col-span-2">
          <SectionHeader
            title="Progresso Acadêmico"
            subtitle="Análise completa da sua jornada universitária"
            action={<Badge tone="brand">{student.course}</Badge>}
          />

          <div className="mt-6 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="font-medium text-slate-600">Conclusão do curso</span>
              <span className="font-bold text-slate-900">{progress}%</span>
            </div>
            <ProgressBar value={progress} height="h-3.5" />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {miniStats.map((m) => {
              const Icon = m.icon;
              return (
                <div
                  key={m.label}
                  className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-100 transition-all hover:bg-white hover:shadow-md"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <IconBadge icon={Icon} tone={m.tone} className="h-10 w-10" size={18} />
                  </div>
                  <p className="text-3xl font-bold tracking-tight text-slate-900">{m.value}</p>
                  <p className="mt-1 text-xs font-medium text-slate-500">{m.label}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-6 rounded-2xl border border-slate-100 p-5">
            <div className="mb-4 flex items-center justify-between">
              <h4 className="font-semibold text-slate-900">Disciplinas atuais</h4>
              <Badge tone="brand">{student.semester}º semestre</Badge>
            </div>
            <div className="space-y-2.5">
              {inProgress.map((d) => (
                <div
                  key={d.code}
                  className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-slate-400">{d.code}</span>
                    <span className="text-sm font-medium text-slate-700">{d.name}</span>
                  </div>
                  <Badge tone="info">{d.credits} créditos</Badge>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <div className="space-y-6">
          {/* Financial */}
          <Card className="p-6">
            <SectionHeader title="Central Financeira" action={<IconBadge icon={Wallet} tone="success" />} />
            <div className="mt-5 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 p-5 text-white">
              <p className="text-xs text-slate-400">Próxima mensalidade</p>
              <p className="mt-1 text-3xl font-bold">{currency(student.nextTuition)}</p>
              <p className="mt-1 text-xs text-emerald-300">
                Vence em {student.nextTuitionDue} · desconto p/ antecipação
              </p>
            </div>
            <Button block variant="dark" className="mt-4" onClick={() => navigate("assistant")}>
              Negociar / parcelar
            </Button>
          </Card>

          {/* Wellbeing */}
          <Card className="p-6">
            <SectionHeader title="Bem-estar acadêmico" action={<IconBadge icon={HeartPulse} tone="danger" />} />
            <div className="mt-5 space-y-3">
              <div className="rounded-2xl bg-amber-50 p-4 ring-1 ring-amber-100">
                <p className="text-sm font-semibold text-amber-900">Carga elevada detectada</p>
                <p className="mt-0.5 text-sm text-amber-700">Próximas 2 semanas com avaliações concentradas.</p>
              </div>
              <button
                onClick={() => navigate("simulation")}
                className="flex w-full items-center justify-between rounded-2xl border border-slate-100 p-4 text-left transition-colors hover:bg-slate-50"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900">Sugestão automática</p>
                  <p className="mt-0.5 text-sm text-slate-500">Reorganizar horários para reduzir o estresse.</p>
                </div>
                <ArrowRight size={18} className="shrink-0 text-brand-600" />
              </button>
            </div>
          </Card>
        </div>
      </section>

      {/* QUICK ACTIONS */}
      <section>
        <Card className="p-6">
          <SectionHeader title="Ações inteligentes" subtitle="Serviços automatizados e integrados" />
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            <QuickAction
              tone="brand"
              icon={Sparkles}
              title="Falar com a IA"
              text="Tire dúvidas e resolva pendências"
              onClick={() => navigate("assistant")}
            />
            <QuickAction
              tone="info"
              icon={TrendingUp}
              title="Simular formação"
              text="Projete cenários acadêmicos"
              onClick={() => navigate("simulation")}
            />
            <QuickAction
              tone="success"
              icon={FileText}
              title="Emitir histórico"
              text="Documento assinado na hora"
              onClick={() => {
                emitDocument("historico");
                navigate("tracking");
              }}
            />
            <QuickAction
              tone="warning"
              icon={Clock3}
              title="Minhas solicitações"
              text="Acompanhe os pedidos"
              onClick={() => navigate("tracking")}
            />
          </div>
        </Card>
      </section>
    </div>
  );
}

function QuickAction({
  icon: Icon,
  title,
  text,
  tone,
  onClick,
}: {
  icon: typeof Sparkles;
  title: string;
  text: string;
  tone: Tone;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="group flex flex-col items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5 text-left transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lg"
    >
      <IconBadge icon={Icon} tone={tone} className="h-12 w-12" size={22} />
      <div>
        <p className="font-semibold text-slate-900">{title}</p>
        <p className="mt-0.5 text-xs text-slate-500">{text}</p>
      </div>
      <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-brand-600 opacity-0 transition-opacity group-hover:opacity-100">
        Abrir <ArrowRight size={13} />
      </span>
    </button>
  );
}
