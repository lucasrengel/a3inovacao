import { X, Download, Printer, ShieldCheck } from "lucide-react";
import { useStore } from "../store/AppStore";
import { Button } from "./ui";
import { kindMeta } from "../lib/status";
import { formatDateTime } from "../lib/format";
import type { AppRequest } from "../store/types";

export function ArtifactModal({
  req,
  onClose,
}: {
  req: AppRequest | null;
  onClose: () => void;
}) {
  const { downloadRequest } = useStore();
  if (!req) return null;
  const meta = kindMeta[req.kind];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-fade-in" onClick={onClose} />

      <div className="relative flex max-h-[88vh] w-full max-w-2xl animate-pop flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-700">
              <meta.icon size={18} />
            </span>
            <div>
              <p className="font-bold text-slate-900">{req.title}</p>
              <p className="text-xs text-slate-500">
                Protocolo {req.protocol} · {formatDateTime(req.updatedAt)}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="grid h-9 w-9 place-items-center rounded-xl text-slate-500 hover:bg-slate-100"
            aria-label="Fechar"
          >
            <X size={20} />
          </button>
        </div>

        <div className="scroll-thin flex-1 overflow-y-auto bg-slate-50 p-4 sm:p-6">
          <div className="print-area mx-auto max-w-xl rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <pre className="whitespace-pre-wrap break-words font-mono text-[12.5px] leading-relaxed text-slate-700">
              {req.artifact ?? "Documento em processamento..."}
            </pre>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-6 py-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600">
            <ShieldCheck size={15} /> Documento autêntico e validável online
          </span>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" icon={Printer} onClick={() => window.print()}>
              Imprimir
            </Button>
            <Button size="sm" icon={Download} onClick={() => downloadRequest(req)}>
              Baixar
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
