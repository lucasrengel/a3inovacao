import {
  FileText,
  GraduationCap,
  CalendarCheck,
  BadgeCheck,
  BookMarked,
  ScrollText,
  type LucideIcon,
} from "lucide-react";
import type { Discipline, Student } from "../store/types";
import { currency, formatDate } from "./format";

export interface DocumentType {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  /** processing time in ms used by the mock pipeline */
  eta: number;
  fee: number;
  signed: boolean;
}

export const documentCatalog: DocumentType[] = [
  {
    id: "historico",
    name: "Histórico Escolar",
    description: "Disciplinas cursadas, notas, créditos e coeficiente de rendimento.",
    icon: ScrollText,
    eta: 4200,
    fee: 0,
    signed: true,
  },
  {
    id: "matricula",
    name: "Declaração de Matrícula",
    description: "Comprova vínculo e semestre atual. Aceita para estágios e benefícios.",
    icon: GraduationCap,
    eta: 2600,
    fee: 0,
    signed: true,
  },
  {
    id: "frequencia",
    name: "Comprovante de Frequência",
    description: "Percentual de presença consolidado no semestre vigente.",
    icon: CalendarCheck,
    eta: 2600,
    fee: 0,
    signed: true,
  },
  {
    id: "vinculo",
    name: "Atestado de Vínculo",
    description: "Confirma que o aluno está regularmente matriculado na instituição.",
    icon: BadgeCheck,
    eta: 2400,
    fee: 0,
    signed: true,
  },
  {
    id: "ementa",
    name: "Ementa das Disciplinas",
    description: "Conteúdo programático das disciplinas já concluídas.",
    icon: BookMarked,
    eta: 5200,
    fee: 12,
    signed: false,
  },
  {
    id: "conclusao",
    name: "Declaração de Conclusão",
    description: "Declara a conclusão de disciplinas com aproveitamento.",
    icon: FileText,
    eta: 3200,
    fee: 0,
    signed: true,
  },
];

export function getDocumentType(id: string): DocumentType | undefined {
  return documentCatalog.find((d) => d.id === id);
}

const INSTITUTION = "Campus Inteligente — Centro Universitário A3 Inovação";

function header(title: string, protocol: string): string {
  return [
    INSTITUTION,
    "Secretaria Acadêmica Digital",
    "",
    title.toUpperCase(),
    `Protocolo: ${protocol}     Emissão: ${formatDate(Date.now())}`,
    "".padEnd(64, "─"),
    "",
  ].join("\n");
}

/** Deterministic, ASCII-safe authentication code (btoa breaks on accents/em-dash). */
function authCode(seed: string): string {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < seed.length; i++) {
    const ch = seed.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = (h1 ^ (h1 >>> 16)) >>> 0;
  h2 = (h2 ^ (h2 >>> 16)) >>> 0;
  return (h1.toString(36) + h2.toString(36)).toUpperCase().slice(0, 16);
}

function footer(protocol: string, signed: boolean): string {
  const hash = authCode(protocol + INSTITUTION);
  const lines = ["", "".padEnd(64, "─")];
  if (signed) {
    lines.push(
      "Documento assinado digitalmente e válido sem assinatura manual.",
      `Código de autenticação: ${hash}`,
      `Valide em: campusinteligente.edu/validar/${protocol}`,
    );
  } else {
    lines.push(`Código de autenticação: ${hash}`);
  }
  return lines.join("\n");
}

function studentBlock(s: Student): string {
  return [
    `Aluno(a): ${s.name}`,
    `Matrícula: ${s.registration}`,
    `Curso: ${s.course}`,
    `Semestre atual: ${s.semester}º`,
    "",
  ].join("\n");
}

export function generateArtifact(
  docId: string,
  student: Student,
  disciplines: Discipline[],
  protocol: string,
): string {
  const doc = getDocumentType(docId);
  const title = doc?.name ?? "Documento Acadêmico";
  let body: string;

  switch (docId) {
    case "historico": {
      const completed = disciplines.filter((d) => d.status === "completed");
      const rows = completed
        .map(
          (d) =>
            `${d.code.padEnd(8)} ${d.name.padEnd(34).slice(0, 34)} ${String(
              d.credits,
            ).padStart(3)}cr   nota ${d.grade?.toFixed(1)}`,
        )
        .join("\n");
      body = [
        "HISTÓRICO DE DISCIPLINAS CONCLUÍDAS",
        "",
        rows,
        "",
        `Créditos integralizados: ${student.credits} de ${student.totalCredits}`,
        `Coeficiente de Rendimento Acadêmico (CRA): ${student.cra.toFixed(1)}`,
      ].join("\n");
      break;
    }
    case "matricula":
      body = [
        `Declaramos, para os devidos fins, que ${student.name} encontra-se`,
        `regularmente matriculado(a) no ${student.semester}º semestre do curso de`,
        `${student.course}, sob a matrícula ${student.registration}, no período`,
        "letivo 2026.1, com situação acadêmica e financeira regular.",
      ].join("\n");
      break;
    case "frequencia":
      body = [
        `Declaramos que ${student.name} possui frequência consolidada de`,
        `${student.attendance}% nas disciplinas do semestre vigente, atendendo ao`,
        "mínimo regimental de 75% exigido para aprovação.",
      ].join("\n");
      break;
    case "vinculo":
      body = [
        `Atestamos que ${student.name}, matrícula ${student.registration}, mantém`,
        `vínculo ativo com esta instituição no curso de ${student.course},`,
        "estando apto(a) ao exercício de atividades acadêmicas e de estágio.",
      ].join("\n");
      break;
    case "ementa": {
      const completed = disciplines.filter((d) => d.status === "completed");
      body = [
        "EMENTAS DAS DISCIPLINAS CONCLUÍDAS",
        "",
        completed
          .map(
            (d) =>
              `• ${d.name} (${d.code}) — ${d.credits} créditos\n  Conteúdo programático aprovado pelo colegiado do curso.`,
          )
          .join("\n"),
      ].join("\n");
      break;
    }
    case "conclusao": {
      const completed = disciplines.filter((d) => d.status === "completed");
      body = [
        `Declaramos que ${student.name} concluiu, com aproveitamento, as`,
        `seguintes ${completed.length} disciplinas do curso de ${student.course}:`,
        "",
        completed.map((d) => `• ${d.name} — nota ${d.grade?.toFixed(1)}`).join("\n"),
      ].join("\n");
      break;
    }
    default:
      body = "Conteúdo do documento.";
  }

  const fee = doc?.fee
    ? `\n\nTaxa de emissão: ${currency(doc.fee)} (quitada).`
    : "";

  return [
    header(title, protocol),
    studentBlock(student),
    body,
    fee,
    footer(protocol, doc?.signed ?? false),
  ].join("\n");
}
