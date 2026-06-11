import type { Discipline, Student, View } from "../store/types";
import { currency } from "./format";

export interface AssistantAction {
  type: "navigate" | "emitDocument";
  label: string;
  view?: View;
  documentId?: string;
}

export interface AssistantReply {
  text: string;
  suggestions?: string[];
  action?: AssistantAction;
}

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function has(haystack: string, needles: string[]): boolean {
  return needles.some((n) => haystack.includes(n));
}

/** Whole-word match — avoids false positives like "ola" inside "escolar". */
function hasWord(haystack: string, needles: string[]): boolean {
  return needles.some((n) =>
    new RegExp(`(^|[^a-z0-9])${n}([^a-z0-9]|$)`).test(haystack),
  );
}

const docKeywords: { id: string; words: string[] }[] = [
  { id: "historico", words: ["historico", "boletim escolar"] },
  { id: "matricula", words: ["matricula", "declaracao de matricula"] },
  { id: "frequencia", words: ["frequencia", "presenca declaracao", "comprovante de frequencia"] },
  { id: "vinculo", words: ["vinculo", "atestado"] },
  { id: "ementa", words: ["ementa"] },
  { id: "conclusao", words: ["conclusao", "conclui"] },
];

export function respond(
  raw: string,
  student: Student,
  disciplines: Discipline[],
): AssistantReply {
  const msg = normalize(raw);
  const completed = disciplines.filter((d) => d.status === "completed");
  const inProgress = disciplines.filter((d) => d.status === "in_progress");

  // Greetings
  if (hasWord(msg, ["bom dia", "boa tarde", "boa noite", "ola", "oi", "hello", "ei"])) {
    return {
      text: `Olá, ${student.name.split(" ")[0]}! Tudo certo por aqui. Posso analisar seu desempenho, simular cenários de formação, emitir documentos ou acompanhar solicitações. O que você precisa?`,
      suggestions: ["Posso me formar antes?", "Emitir meu histórico escolar", "Como está meu desempenho?"],
    };
  }

  // Thanks
  if (has(msg, ["obrigad", "valeu", "agradec", "muito bom", "perfeito"])) {
    return {
      text: "Disponha! Estou aqui 24/7 sempre que precisar. 😊",
      suggestions: ["Simular formação", "Acompanhar solicitações"],
    };
  }

  // Graduate earlier / simulation
  if (has(msg, ["formar antes", "antecipar", "concluir antes", "terminar antes", "me formar", "formatura", "quando me formo", "quanto falta"])) {
    return {
      text: "Analisei sua grade: ao adicionar 2 disciplinas por semestre e aproveitar cursos de férias, você pode concluir o curso até 1 semestre antes — mantendo CRA acima de 8. Quer abrir o simulador e testar esse cenário em detalhe?",
      action: { type: "navigate", view: "simulation", label: "Abrir simulador acadêmico" },
      suggestions: ["Aliviar minha carga", "Como está meu desempenho?"],
    };
  }

  // Specific document
  for (const dk of docKeywords) {
    if (has(msg, dk.words)) {
      const docName =
        dk.id === "historico"
          ? "Histórico Escolar"
          : dk.id === "matricula"
          ? "Declaração de Matrícula"
          : dk.id === "frequencia"
          ? "Comprovante de Frequência"
          : dk.id === "vinculo"
          ? "Atestado de Vínculo"
          : dk.id === "ementa"
          ? "Ementa das Disciplinas"
          : "Declaração de Conclusão";
      return {
        text: `Posso emitir seu(sua) ${docName} agora mesmo. A geração é automática e o documento fica assinado digitalmente em poucos segundos. Confirma a emissão?`,
        action: { type: "emitDocument", documentId: dk.id, label: `Emitir ${docName}` },
        suggestions: ["Ver todos os documentos", "Acompanhar solicitações"],
      };
    }
  }

  // Generic document mention
  if (has(msg, ["documento", "emitir", "declaracao", "certidao", "comprovante"])) {
    return {
      text: "Na Emissão de Documentos você gera histórico, declaração de matrícula, atestado de vínculo, comprovante de frequência e mais — tudo automático e assinado digitalmente. Quer que eu abra essa central?",
      action: { type: "navigate", view: "documents", label: "Abrir emissão de documentos" },
      suggestions: ["Emitir meu histórico escolar", "Emitir declaração de matrícula"],
    };
  }

  // Performance / grades
  if (has(msg, ["desempenho", "nota", "rendimento", "cra", "boletim", "como estou", "media"])) {
    const avg =
      completed.reduce((s, d) => s + (d.grade ?? 0), 0) / (completed.length || 1);
    return {
      text: `Seu CRA está em ${student.cra.toFixed(1)} — desempenho excelente. Você concluiu ${completed.length} disciplinas com média ${avg.toFixed(1)} e está cursando ${inProgress.length} no momento (${inProgress
        .map((d) => d.name)
        .join(", ")}). Atenção a Estrutura de Dados, onde a IA detectou queda de ritmo; uma monitoria semanal já reverteria a tendência.`,
      suggestions: ["Simular formação", "Emitir meu histórico escolar"],
    };
  }

  // Financial
  if (has(msg, ["financeiro", "mensalidade", "boleto", "pagar", "pagamento", "divida", "valor", "parcel", "desconto"])) {
    return {
      text: `Sua situação financeira está regular, sem pendências. A próxima mensalidade é de ${currency(
        student.nextTuition,
      )} com vencimento em ${student.nextTuitionDue}. Há desconto para pagamento antecipado e a opção de parcelamento direto pela plataforma.`,
      suggestions: ["Acompanhar solicitações", "Como está meu desempenho?"],
    };
  }

  // Attendance
  if (has(msg, ["presenca", "frequencia", "falta", "faltei", "faltas"])) {
    return {
      text: `Sua frequência consolidada é de ${student.attendance}%, bem acima do mínimo de 75%. Você tem margem confortável, mas evite faltas seguidas em Estrutura de Dados neste período.`,
      action: { type: "emitDocument", documentId: "frequencia", label: "Emitir comprovante de frequência" },
      suggestions: ["Como está meu desempenho?", "Simular formação"],
    };
  }

  // Disciplines / schedule
  if (has(msg, ["disciplina", "materia", "grade", "horario", "cursando", "semestre"])) {
    return {
      text: `Neste ${student.semester}º semestre você cursa: ${inProgress
        .map((d) => `${d.name} (${d.credits} créditos)`)
        .join(", ")}. Já integralizou ${student.credits} de ${student.totalCredits} créditos. Quer simular adicionar ou trancar alguma disciplina?`,
      action: { type: "navigate", view: "simulation", label: "Abrir simulador" },
      suggestions: ["Posso me formar antes?", "Aliviar minha carga"],
    };
  }

  // Simulation explicit
  if (has(msg, ["simular", "simulacao", "cenario", "trancar", "carga", "aumentar", "troca de curso"])) {
    return {
      text: "O simulador acadêmico projeta tempo de formação, CRA, carga e probabilidade de conclusão para cada cenário — trancar disciplina, aumentar carga, cursos de férias ou troca de curso. Vou abrir para você ajustar os parâmetros.",
      action: { type: "navigate", view: "simulation", label: "Abrir simulador acadêmico" },
      suggestions: ["Posso me formar antes?", "Emitir meu histórico escolar"],
    };
  }

  // Tracking
  if (has(msg, ["solicitacao", "acompanhar", "protocolo", "status", "andamento", "pedido", "request"])) {
    return {
      text: "No Acompanhamento de Solicitações você vê o status em tempo real de cada pedido — documentos, simulações salvas e processos acadêmicos — com protocolo e linha do tempo. Quer abrir?",
      action: { type: "navigate", view: "tracking", label: "Abrir acompanhamento" },
      suggestions: ["Emitir meu histórico escolar", "Como está meu desempenho?"],
    };
  }

  // Fallback
  return {
    text: "Entendi! Posso ajudar com desempenho acadêmico, simulação de formação, emissão de documentos e acompanhamento de solicitações. Sobre qual desses você quer falar?",
    suggestions: [
      "Posso me formar antes?",
      "Emitir meu histórico escolar",
      "Como está meu desempenho?",
      "Acompanhar solicitações",
    ],
  };
}
