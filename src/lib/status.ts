import {
  Clock,
  Loader,
  CheckCircle2,
  XCircle,
  FileText,
  FlaskConical,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";
import type { RequestKind, RequestStatus } from "../store/types";
import type { Tone } from "../components/ui";

export const statusMeta: Record<
  RequestStatus,
  { label: string; tone: Tone; icon: LucideIcon }
> = {
  pending: { label: "Pendente", tone: "warning", icon: Clock },
  processing: { label: "Em processamento", tone: "info", icon: Loader },
  completed: { label: "Concluído", tone: "success", icon: CheckCircle2 },
  canceled: { label: "Cancelado", tone: "neutral", icon: XCircle },
};

export const kindMeta: Record<
  RequestKind,
  { label: string; icon: LucideIcon; tone: Tone }
> = {
  document: { label: "Documento", icon: FileText, tone: "brand" },
  simulation: { label: "Simulação", icon: FlaskConical, tone: "info" },
  academic: { label: "Acadêmico", icon: GraduationCap, tone: "warning" },
};
