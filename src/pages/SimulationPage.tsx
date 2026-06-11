import { useMemo, useState } from "react";
import {
  FlaskConical,
  Minus,
  Plus,
  Sun,
  CalendarClock,
  Target,
  Gauge,
  TrendingUp,
  TrendingDown,
  Save,
  CheckCircle2,
  ArrowRight,
  RefreshCcw,
  Repeat,
} from "lucide-react";
import { useStore } from "../store/AppStore";
import { Card, Button, Badge, IconBadge, SectionHeader, ProgressBar, cn } from "../components/ui";
import {
  simulate,
  presets,
  defaultConfig,
  type SimConfig,
} from "../lib/simulator";
import type { Tone } from "../components/ui";

export function SimulationPage() {
  const { student, disciplines, saveSimulation, navigate } = useStore();
  const [config, setConfig] = useState<SimConfig>(defaultConfig);
  const [saved, setSaved] = useState(false);

  const result = useMemo(
    () => simulate(student, disciplines, config),
    [student, disciplines, config],
  );

  const patch = (p: Partial<SimConfig>) => {
    setConfig((c) => ({ ...c, ...p }));
    setSaved(false);
  };

  const applyPreset = (c: SimConfig) => {
    setConfig(c);
    setSaved(false);
  };

  const handleSave = () => {
    const meta: Record<string, string> = {
      "Tempo de formação": `${result.projectedSemesters} semestres`,
      Conclusão: result.graduationDate,
      "CRA projetado": result.projectedCra.toFixed(2),
      "Carga semanal": result.workload.level,
      "Prob. de conclusão": `${result.conclusionProbability}%`,
    };
    const artifact = [
      "SIMULAÇÃO ACADÊMICA — Campus Inteligente",
      "".padEnd(48, "─"),
      `Aluno(a): ${student.name}`,
      `Curso: ${student.course}`,
      "",
      result.headline,
      "",
      `Disciplinas por semestre: ${4 + config.extraDisciplines}`,
      `Cursos de férias: ${config.summerCourses ? "sim" : "não"}`,
      `Trancamentos: ${config.lockedDisciplines}`,
      `Meta de nota: ${config.targetGrade.toFixed(1)}`,
      `Créditos aproveitados: ${config.transferCredits}`,
      "",
      `Tempo projetado: ${result.projectedSemesters} semestres (base ${result.baselineSemesters})`,
      `Conclusão estimada: ${result.graduationDate}`,
      `CRA projetado: ${result.projectedCra.toFixed(2)}`,
      `Probabilidade de conclusão: ${result.conclusionProbability}%`,
    ].join("\n");
    saveSimulation(
      `Simulação: ${result.headline.replace(/\.$/, "")}`,
      `Cenário com ${4 + config.extraDisciplines} disciplinas/semestre e meta de nota ${config.targetGrade.toFixed(1)}.`,
      artifact,
      meta,
    );
    setSaved(true);
  };

  const disciplinesPerSem = 4 + config.extraDisciplines;
  const probTone: Tone =
    result.conclusionProbability >= 80 ? "success" : result.conclusionProbability >= 60 ? "warning" : "danger";
  const workloadTone: Tone =
    result.workload.level === "Leve"
      ? "info"
      : result.workload.level === "Equilibrada"
      ? "success"
      : result.workload.level === "Elevada"
      ? "warning"
      : "danger";

  return (
    <div className="space-y-6">
      {/* Presets */}
      <Card className="p-6">
        <SectionHeader
          title="Cenários sugeridos pela IA"
          subtitle="Comece por um cenário e ajuste os parâmetros abaixo"
          action={
            <Button variant="ghost" size="sm" icon={RefreshCcw} onClick={() => applyPreset(defaultConfig)}>
              Reiniciar
            </Button>
          }
        />
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {presets.map((p) => {
            const isActive = JSON.stringify(p.config) === JSON.stringify(config);
            return (
              <button
                key={p.id}
                onClick={() => applyPreset(p.config)}
                className={cn(
                  "rounded-2xl border p-4 text-left transition-all hover:-translate-y-0.5 hover:shadow-md",
                  isActive ? "border-brand-400 bg-brand-50 ring-1 ring-brand-200" : "border-slate-200 bg-white",
                )}
              >
                <p className="text-sm font-semibold text-slate-900">{p.label}</p>
                <p className="mt-1 text-xs text-slate-500">{p.description}</p>
              </button>
            );
          })}
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* CONTROLS */}
        <Card className="space-y-7 p-6 xl:col-span-2">
          <SectionHeader
            title="Parâmetros do cenário"
            subtitle="Ajuste e veja o impacto recalculado em tempo real"
            action={<IconBadge icon={FlaskConical} tone="brand" />}
          />

          <Stepper
            icon={CalendarClock}
            label="Disciplinas por semestre"
            hint={`Padrão da grade: 4 disciplinas (${result.effectiveLoad} créditos/sem.)`}
            value={disciplinesPerSem}
            min={2}
            max={7}
            onChange={(v) => patch({ extraDisciplines: v - 4 })}
          />

          <Stepper
            icon={Repeat}
            label="Disciplinas trancadas"
            hint="Cada trancamento adia parte da formação"
            value={config.lockedDisciplines}
            min={0}
            max={3}
            onChange={(v) => patch({ lockedDisciplines: v })}
          />

          <RangeControl
            icon={Target}
            label="Meta de nota nas próximas disciplinas"
            value={config.targetGrade}
            min={5}
            max={10}
            step={0.5}
            display={config.targetGrade.toFixed(1)}
            onChange={(v) => patch({ targetGrade: v })}
          />

          <RangeControl
            icon={ArrowRight}
            label="Créditos aproveitados (troca de curso)"
            value={config.transferCredits}
            min={0}
            max={72}
            step={4}
            display={`${config.transferCredits} créditos`}
            onChange={(v) => patch({ transferCredits: v })}
          />

          <Toggle
            icon={Sun}
            label="Cursos de férias / intensivos"
            hint="Antecipa disciplinas no período de recesso"
            checked={config.summerCourses}
            onChange={(v) => patch({ summerCourses: v })}
          />
        </Card>

        {/* RESULTS */}
        <div className="space-y-6">
          <Card className="overflow-hidden">
            <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 p-6 text-white">
              <Badge solid tone="brand" className="bg-white/15">
                <Gauge size={14} /> Projeção da IA
              </Badge>
              <p className="mt-4 text-lg font-bold leading-snug text-balance">{result.headline}</p>

              <div className="mt-6 flex items-center gap-5">
                <Gauge2 value={result.conclusionProbability} tone={probTone} />
                <div className="space-y-1">
                  <p className="text-xs text-slate-400">Probabilidade de conclusão</p>
                  <p className="text-3xl font-bold">{result.conclusionProbability}%</p>
                  <p className="text-xs text-slate-400">no prazo projetado</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 divide-x divide-slate-100 border-t border-slate-100">
              <Metric
                label="Tempo de formação"
                value={`${result.projectedSemesters}`}
                unit="semestres"
                delta={result.deltaSemesters}
                deltaGood={result.deltaSemesters >= 0}
                deltaLabel={
                  result.deltaSemesters === 0
                    ? "no prazo"
                    : `${result.deltaSemesters > 0 ? "−" : "+"}${Math.abs(result.deltaSemesters)} vs. base`
                }
              />
              <Metric
                label="CRA projetado"
                value={result.projectedCra.toFixed(1)}
                unit={`atual ${student.cra.toFixed(1)}`}
                delta={result.craDelta}
                deltaGood={result.craDelta >= 0}
                deltaLabel={`${result.craDelta >= 0 ? "+" : ""}${result.craDelta.toFixed(2)}`}
              />
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-900">Carga semanal estimada</p>
              <Badge tone={workloadTone}>{result.workload.level}</Badge>
            </div>
            <ProgressBar
              value={result.workload.index}
              className="mt-3"
              barClassName={cn(
                workloadTone === "info" && "from-sky-400 to-sky-500",
                workloadTone === "success" && "from-emerald-400 to-emerald-500",
                workloadTone === "warning" && "from-amber-400 to-amber-500",
                workloadTone === "danger" && "from-rose-400 to-rose-500",
              )}
            />
            <div className="mt-4 flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <CalendarClock size={16} className="text-brand-600" />
                Conclusão estimada
              </div>
              <span className="text-sm font-semibold capitalize text-slate-900">{result.graduationDate}</span>
            </div>

            {saved ? (
              <div className="mt-4 flex items-center justify-between rounded-2xl bg-emerald-50 px-4 py-3 ring-1 ring-emerald-100">
                <span className="flex items-center gap-2 text-sm font-medium text-emerald-700">
                  <CheckCircle2 size={16} /> Simulação salva
                </span>
                <button
                  onClick={() => navigate("tracking")}
                  className="text-sm font-semibold text-emerald-700 hover:underline"
                >
                  Ver no acompanhamento
                </button>
              </div>
            ) : (
              <Button block icon={Save} className="mt-4" onClick={handleSave}>
                Salvar simulação
              </Button>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}

/* ---------- controls ---------- */

function Stepper({
  icon: Icon,
  label,
  hint,
  value,
  min,
  max,
  onChange,
}: {
  icon: typeof Plus;
  label: string;
  hint: string;
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-start gap-3">
        <IconBadge icon={Icon} tone="brand" className="h-10 w-10" size={18} />
        <div>
          <p className="text-sm font-semibold text-slate-900">{label}</p>
          <p className="text-xs text-slate-500">{hint}</p>
        </div>
      </div>
      <div className="flex items-center gap-1 rounded-2xl bg-slate-100 p-1">
        <button
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          className="grid h-9 w-9 place-items-center rounded-xl bg-white text-slate-700 shadow-sm transition hover:text-brand-600 disabled:opacity-40"
        >
          <Minus size={16} />
        </button>
        <span className="w-8 text-center text-base font-bold text-slate-900">{value}</span>
        <button
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          className="grid h-9 w-9 place-items-center rounded-xl bg-white text-slate-700 shadow-sm transition hover:text-brand-600 disabled:opacity-40"
        >
          <Plus size={16} />
        </button>
      </div>
    </div>
  );
}

function RangeControl({
  icon: Icon,
  label,
  value,
  min,
  max,
  step,
  display,
  onChange,
}: {
  icon: typeof Target;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <IconBadge icon={Icon} tone="brand" className="h-10 w-10" size={18} />
          <p className="text-sm font-semibold text-slate-900">{label}</p>
        </div>
        <Badge tone="brand">{display}</Badge>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-brand-600"
      />
    </div>
  );
}

function Toggle({
  icon: Icon,
  label,
  hint,
  checked,
  onChange,
}: {
  icon: typeof Sun;
  label: string;
  hint: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-start gap-3">
        <IconBadge icon={Icon} tone="brand" className="h-10 w-10" size={18} />
        <div>
          <p className="text-sm font-semibold text-slate-900">{label}</p>
          <p className="text-xs text-slate-500">{hint}</p>
        </div>
      </div>
      <button
        onClick={() => onChange(!checked)}
        className={cn(
          "relative h-7 w-12 shrink-0 rounded-full transition-colors",
          checked ? "bg-brand-600" : "bg-slate-300",
        )}
        role="switch"
        aria-checked={checked}
      >
        <span
          className={cn(
            "absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-transform",
            checked ? "translate-x-6" : "translate-x-1",
          )}
        />
      </button>
    </div>
  );
}

/* ---------- metric + gauge ---------- */

function Metric({
  label,
  value,
  unit,
  delta,
  deltaGood,
  deltaLabel,
}: {
  label: string;
  value: string;
  unit: string;
  delta: number;
  deltaGood: boolean;
  deltaLabel: string;
}) {
  return (
    <div className="p-5">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-bold text-slate-900">{value}</p>
      <p className="text-[11px] text-slate-400">{unit}</p>
      {delta !== 0 && (
        <span
          className={cn(
            "mt-2 inline-flex items-center gap-1 text-xs font-semibold",
            deltaGood ? "text-emerald-600" : "text-rose-600",
          )}
        >
          {deltaGood ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
          {deltaLabel}
        </span>
      )}
    </div>
  );
}

function Gauge2({ value, tone }: { value: number; tone: Tone }) {
  const r = 34;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  const color =
    tone === "success" ? "#34d399" : tone === "warning" ? "#fbbf24" : tone === "danger" ? "#fb7185" : "#9a78ff";
  return (
    <svg width="84" height="84" viewBox="0 0 84 84" className="-rotate-90">
      <circle cx="42" cy="42" r={r} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="8" />
      <circle
        cx="42"
        cy="42"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={offset}
        style={{ transition: "stroke-dashoffset 0.7s ease" }}
      />
    </svg>
  );
}
