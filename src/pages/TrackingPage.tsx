import { useMemo, useState } from "react";
import {
  Search,
  Eye,
  Download,
  XCircle,
  ChevronDown,
  Inbox,
  Layers,
  Clock,
  Loader,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { useStore } from "../store/AppStore";
import { Card, Button, Badge, IconBadge, cn } from "../components/ui";
import { ArtifactModal } from "../components/ArtifactModal";
import { statusMeta, kindMeta } from "../lib/status";
import { formatDateTime, relativeTime } from "../lib/format";
import type { AppRequest, RequestKind, RequestStatus } from "../store/types";
import type { Tone } from "../components/ui";

type StatusFilter = "all" | RequestStatus;
type KindFilter = "all" | RequestKind;

export function TrackingPage() {
  const { requests, navigate, downloadRequest, cancelRequest } = useStore();
  const [status, setStatus] = useState<StatusFilter>("all");
  const [kind, setKind] = useState<KindFilter>("all");
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [preview, setPreview] = useState<AppRequest | null>(null);

  const counts = useMemo(
    () => ({
      total: requests.length,
      pending: requests.filter((r) => r.status === "pending").length,
      processing: requests.filter((r) => r.status === "processing").length,
      completed: requests.filter((r) => r.status === "completed").length,
    }),
    [requests],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...requests]
      .sort((a, b) => b.updatedAt - a.updatedAt)
      .filter((r) => (status === "all" ? true : r.status === status))
      .filter((r) => (kind === "all" ? true : r.kind === kind))
      .filter(
        (r) =>
          !q ||
          r.title.toLowerCase().includes(q) ||
          r.protocol.toLowerCase().includes(q),
      );
  }, [requests, status, kind, query]);

  const stats: { key: StatusFilter; label: string; value: number; icon: typeof Layers; tone: Tone }[] = [
    { key: "all", label: "Total", value: counts.total, icon: Layers, tone: "brand" },
    { key: "pending", label: "Pendentes", value: counts.pending, icon: Clock, tone: "warning" },
    { key: "processing", label: "Em processo", value: counts.processing, icon: Loader, tone: "info" },
    { key: "completed", label: "Concluídos", value: counts.completed, icon: CheckCircle2, tone: "success" },
  ];

  const kindFilters: { key: KindFilter; label: string }[] = [
    { key: "all", label: "Todos" },
    { key: "document", label: "Documentos" },
    { key: "simulation", label: "Simulações" },
    { key: "academic", label: "Acadêmicos" },
  ];

  return (
    <div className="space-y-6">
      {/* stat cards (clickable filters) */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => {
          const Icon = s.icon;
          const active = status === s.key;
          return (
            <button
              key={s.key}
              onClick={() => setStatus(s.key)}
              className={cn(
                "flex items-center gap-4 rounded-3xl bg-white p-5 text-left ring-1 transition-all hover:shadow-md",
                active ? "ring-2 ring-brand-400" : "ring-slate-200/70",
              )}
            >
              <IconBadge icon={Icon} tone={s.tone} className="h-12 w-12" size={20} />
              <div>
                <p className="text-3xl font-bold tracking-tight text-slate-900">{s.value}</p>
                <p className="text-xs font-medium text-slate-500">{s.label}</p>
              </div>
            </button>
          );
        })}
      </div>

      <Card className="p-6">
        {/* toolbar */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {kindFilters.map((k) => (
              <button
                key={k.key}
                onClick={() => setKind(k.key)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                  kind === k.key
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200",
                )}
              >
                {k.label}
              </button>
            ))}
          </div>
          <div className="relative lg:w-72">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por título ou protocolo..."
              className="h-11 w-full rounded-2xl bg-slate-100 pl-10 pr-4 text-sm outline-none ring-1 ring-transparent transition-shadow placeholder:text-slate-400 focus:bg-white focus:ring-brand-400"
            />
          </div>
        </div>

        {/* list */}
        <div className="mt-6 space-y-3">
          {filtered.length === 0 && (
            <div className="grid place-items-center rounded-2xl border border-dashed border-slate-200 py-16 text-center">
              <IconBadge icon={Inbox} tone="neutral" className="h-14 w-14" size={26} />
              <p className="mt-4 font-semibold text-slate-700">Nenhuma solicitação encontrada</p>
              <p className="mt-1 max-w-xs text-sm text-slate-400">
                Ajuste os filtros ou gere uma nova solicitação pela IA ou pela emissão de documentos.
              </p>
              <div className="mt-4 flex gap-2">
                <Button size="sm" variant="secondary" onClick={() => navigate("documents")}>
                  Emitir documento
                </Button>
                <Button size="sm" variant="ghost" iconRight={ArrowRight} onClick={() => navigate("assistant")}>
                  Falar com a IA
                </Button>
              </div>
            </div>
          )}

          {filtered.map((r) => {
            const sm = statusMeta[r.status];
            const km = kindMeta[r.kind];
            const StatusIcon = sm.icon;
            const KindIcon = km.icon;
            const isOpen = expanded === r.id;
            const canCancel = r.status === "pending" || r.status === "processing";
            const hasArtifact = Boolean(r.artifact) && r.status === "completed";

            return (
              <div
                key={r.id}
                className="overflow-hidden rounded-2xl border border-slate-200 transition-colors hover:border-slate-300"
              >
                <button
                  onClick={() => setExpanded(isOpen ? null : r.id)}
                  className="flex w-full items-center gap-4 p-4 text-left"
                >
                  <IconBadge icon={KindIcon} tone={km.tone} className="h-11 w-11 shrink-0" size={18} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="truncate font-semibold text-slate-900">{r.title}</p>
                      <Badge tone={km.tone}>{km.label}</Badge>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-slate-400">
                      {r.protocol} · atualizado {relativeTime(r.updatedAt)}
                    </p>
                  </div>
                  <Badge tone={sm.tone}>
                    <StatusIcon size={12} className={cn(r.status === "processing" && "animate-spin")} />
                    <span className="hidden sm:inline">{sm.label}</span>
                  </Badge>
                  <ChevronDown
                    size={18}
                    className={cn("shrink-0 text-slate-400 transition-transform", isOpen && "rotate-180")}
                  />
                </button>

                {isOpen && (
                  <div className="animate-fade-in border-t border-slate-100 bg-slate-50/60 p-5">
                    <p className="text-sm text-slate-600">{r.description}</p>

                    {r.meta && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {Object.entries(r.meta).map(([k, v]) => (
                          <span
                            key={k}
                            className="rounded-lg bg-white px-2.5 py-1 text-xs text-slate-600 ring-1 ring-slate-200"
                          >
                            <span className="text-slate-400">{k}:</span> <span className="font-medium">{v}</span>
                          </span>
                        ))}
                      </div>
                    )}

                    {/* timeline */}
                    <div className="mt-5">
                      <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
                        Linha do tempo
                      </p>
                      <ol className="space-y-3">
                        {r.timeline.map((t, i) => {
                          const last = i === r.timeline.length - 1;
                          return (
                            <li key={i} className="flex gap-3">
                              <div className="flex flex-col items-center">
                                <span
                                  className={cn(
                                    "grid h-5 w-5 place-items-center rounded-full",
                                    last ? "bg-brand-600 text-white" : "bg-slate-300 text-white",
                                  )}
                                >
                                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                                </span>
                                {!last && <span className="my-0.5 w-px flex-1 bg-slate-200" />}
                              </div>
                              <div className="-mt-0.5 pb-1">
                                <p className="text-sm font-medium text-slate-700">{t.label}</p>
                                <p className="text-xs text-slate-400">{formatDateTime(t.at)}</p>
                              </div>
                            </li>
                          );
                        })}
                      </ol>
                    </div>

                    {/* actions */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {hasArtifact && (
                        <>
                          <Button size="sm" icon={Eye} onClick={() => setPreview(r)}>
                            Visualizar
                          </Button>
                          <Button size="sm" variant="outline" icon={Download} onClick={() => downloadRequest(r)}>
                            Baixar
                          </Button>
                        </>
                      )}
                      {canCancel && (
                        <Button size="sm" variant="ghost" icon={XCircle} className="text-rose-600 hover:bg-rose-50" onClick={() => cancelRequest(r.id)}>
                          Cancelar
                        </Button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Card>

      <ArtifactModal req={preview} onClose={() => setPreview(null)} />
    </div>
  );
}
