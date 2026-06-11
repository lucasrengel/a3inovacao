import { useState } from "react";
import {
  ShieldCheck,
  Zap,
  Leaf,
  Eye,
  Download,
  Loader,
  Clock,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { useStore } from "../store/AppStore";
import { Card, Button, Badge, IconBadge, SectionHeader, cn } from "../components/ui";
import { ArtifactModal } from "../components/ArtifactModal";
import { documentCatalog } from "../lib/documents";
import { currency, relativeTime } from "../lib/format";
import { statusMeta } from "../lib/status";
import type { AppRequest } from "../store/types";

const perks = [
  { icon: Zap, title: "Emissão instantânea", text: "Geração automática em segundos" },
  { icon: ShieldCheck, title: "Assinatura digital", text: "Validade jurídica garantida" },
  { icon: Leaf, title: "100% digital", text: "Sem papel, sem filas" },
];

export function DocumentsPage() {
  const { requests, emitDocument, navigate, downloadRequest } = useStore();
  const [preview, setPreview] = useState<AppRequest | null>(null);
  const [justEmitted, setJustEmitted] = useState<string | null>(null);

  const docRequests = requests.filter((r) => r.kind === "document").slice(0, 6);

  const handleEmit = (id: string, name: string) => {
    emitDocument(id);
    setJustEmitted(name);
    window.setTimeout(() => setJustEmitted(null), 3500);
  };

  return (
    <div className="space-y-6">
      {/* perks strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {perks.map((p) => {
          const Icon = p.icon;
          return (
            <Card key={p.title} className="flex items-center gap-3 p-4">
              <IconBadge icon={Icon} tone="brand" className="h-11 w-11" />
              <div>
                <p className="text-sm font-semibold text-slate-900">{p.title}</p>
                <p className="text-xs text-slate-500">{p.text}</p>
              </div>
            </Card>
          );
        })}
      </div>

      {justEmitted && (
        <div className="flex animate-rise items-center justify-between gap-3 rounded-2xl bg-emerald-50 px-5 py-4 ring-1 ring-emerald-100">
          <span className="flex items-center gap-2 text-sm font-medium text-emerald-700">
            <CheckCircle2 size={18} /> {justEmitted} em emissão — você pode acompanhar o andamento.
          </span>
          <Button size="sm" variant="secondary" iconRight={ArrowRight} onClick={() => navigate("tracking")}>
            Acompanhar
          </Button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* catalog */}
        <div className="xl:col-span-2">
          <Card className="p-6">
            <SectionHeader
              title="Catálogo de documentos"
              subtitle="Selecione um documento para emitir automaticamente"
            />
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {documentCatalog.map((doc) => {
                const Icon = doc.icon;
                return (
                  <div
                    key={doc.id}
                    className="group flex flex-col rounded-2xl border border-slate-200 p-5 transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lg"
                  >
                    <div className="mb-4 flex items-start justify-between">
                      <IconBadge icon={Icon} tone="brand" className="h-12 w-12" size={22} />
                      {doc.fee > 0 ? (
                        <Badge tone="warning">{currency(doc.fee)}</Badge>
                      ) : (
                        <Badge tone="success">Gratuito</Badge>
                      )}
                    </div>
                    <p className="font-semibold text-slate-900">{doc.name}</p>
                    <p className="mt-1 flex-1 text-sm text-slate-500">{doc.description}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                        {doc.signed && <ShieldCheck size={13} />}
                        {doc.signed ? "Assinado digital" : "Sem assinatura"}
                      </span>
                      <Button size="sm" iconRight={ArrowRight} onClick={() => handleEmit(doc.id, doc.name)}>
                        Emitir
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* recent */}
        <Card className="flex flex-col p-6">
          <SectionHeader
            title="Emitidos recentemente"
            action={
              <button onClick={() => navigate("tracking")} className="text-sm font-semibold text-brand-600 hover:underline">
                Ver todos
              </button>
            }
          />
          <div className="mt-5 flex-1 space-y-3">
            {docRequests.length === 0 && (
              <div className="grid h-40 place-items-center rounded-2xl border border-dashed border-slate-200 text-center">
                <div className="text-sm text-slate-400">
                  Nenhum documento emitido ainda.
                  <br />
                  Escolha um no catálogo ao lado.
                </div>
              </div>
            )}
            {docRequests.map((r) => {
              const sm = statusMeta[r.status];
              const StatusIcon = sm.icon;
              return (
                <div key={r.id} className="rounded-2xl border border-slate-100 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900">{r.title}</p>
                      <p className="text-xs text-slate-400">
                        {r.protocol} · {relativeTime(r.createdAt)}
                      </p>
                    </div>
                    <Badge tone={sm.tone}>
                      <StatusIcon size={12} className={cn(r.status === "processing" && "animate-spin")} />
                      {sm.label}
                    </Badge>
                  </div>
                  <div className="mt-3">
                    {r.status === "completed" ? (
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" icon={Eye} onClick={() => setPreview(r)}>
                          Visualizar
                        </Button>
                        <Button size="sm" variant="ghost" icon={Download} onClick={() => downloadRequest(r)}>
                          Baixar
                        </Button>
                      </div>
                    ) : r.status === "processing" ? (
                      <p className="flex items-center gap-2 text-xs font-medium text-sky-600">
                        <Loader size={13} className="animate-spin" /> Gerando documento...
                      </p>
                    ) : (
                      <p className="flex items-center gap-2 text-xs text-slate-400">
                        <Clock size={13} /> {sm.label}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <ArtifactModal req={preview} onClose={() => setPreview(null)} />
    </div>
  );
}
