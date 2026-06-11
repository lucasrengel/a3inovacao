import type { AppState, Discipline } from "./types";

const now = Date.now();
const DAY = 86_400_000;

export const disciplines: Discipline[] = [
  // 1º semestre
  { code: "ADS101", name: "Lógica de Programação", credits: 6, status: "completed", grade: 9.2, semester: 1 },
  { code: "ADS102", name: "Matemática Discreta", credits: 4, status: "completed", grade: 8.1, semester: 1 },
  { code: "ADS103", name: "Introdução à Computação", credits: 4, status: "completed", grade: 9.5, semester: 1 },
  { code: "ADS104", name: "Comunicação Empresarial", credits: 2, status: "completed", grade: 8.8, semester: 1 },
  // 2º semestre
  { code: "ADS201", name: "Programação Orientada a Objetos", credits: 6, status: "completed", grade: 8.7, semester: 2 },
  { code: "ADS202", name: "Arquitetura de Computadores", credits: 4, status: "completed", grade: 7.9, semester: 2 },
  { code: "ADS203", name: "Cálculo Aplicado", credits: 4, status: "completed", grade: 7.2, semester: 2 },
  { code: "ADS204", name: "Design de Interfaces", credits: 4, status: "completed", grade: 9.4, semester: 2 },
  // 3º semestre
  { code: "ADS301", name: "Engenharia de Software I", credits: 6, status: "completed", grade: 8.9, semester: 3 },
  { code: "ADS302", name: "Redes de Computadores", credits: 4, status: "completed", grade: 8.3, semester: 3 },
  { code: "ADS303", name: "Probabilidade e Estatística", credits: 4, status: "completed", grade: 7.6, semester: 3 },
  // 4º semestre (atual)
  { code: "ADS401", name: "Programação Web", credits: 6, status: "in_progress", semester: 4 },
  { code: "ADS402", name: "Estrutura de Dados", credits: 6, status: "in_progress", semester: 4 },
  { code: "ADS403", name: "Sistemas Operacionais", credits: 4, status: "in_progress", semester: 4 },
  { code: "ADS404", name: "Banco de Dados", credits: 4, status: "in_progress", semester: 4 },
  // futuros
  { code: "ADS501", name: "Engenharia de Software II", credits: 6, status: "pending", semester: 5 },
  { code: "ADS502", name: "Desenvolvimento Mobile", credits: 6, status: "pending", semester: 5 },
  { code: "ADS503", name: "Inteligência Artificial", credits: 4, status: "pending", semester: 5 },
  { code: "ADS601", name: "Computação em Nuvem", credits: 4, status: "pending", semester: 6 },
  { code: "ADS602", name: "Segurança da Informação", credits: 4, status: "pending", semester: 6 },
  { code: "ADS603", name: "Projeto Integrador / TCC", credits: 8, status: "pending", semester: 6 },
];

export const initialState: AppState = {
  view: "home",
  student: {
    name: "Maria Silva",
    course: "Análise e Desenvolvimento de Sistemas",
    registration: "2024.1.04512",
    semester: 4,
    cra: 8.5,
    credits: 130,
    totalCredits: 200,
    attendance: 96,
    financialStatus: "regular",
    nextTuition: 842,
    nextTuitionDue: "10/07/2026",
  },
  disciplines,
  requests: [
    {
      id: "seed-req-1",
      kind: "document",
      documentId: "matricula",
      title: "Declaração de Matrícula",
      description: "Documento solicitado para estágio supervisionado.",
      status: "completed",
      protocol: "2026-000128",
      createdAt: now - 3 * DAY,
      updatedAt: now - 3 * DAY + 90_000,
      timeline: [
        { label: "Solicitação recebida", at: now - 3 * DAY },
        { label: "Em processamento automático", at: now - 3 * DAY + 30_000 },
        { label: "Documento emitido e assinado digitalmente", at: now - 3 * DAY + 90_000 },
      ],
    },
    {
      id: "seed-req-2",
      kind: "academic",
      title: "Revisão de nota — Cálculo Aplicado",
      description: "Pedido de revisão da avaliação final encaminhado ao colegiado.",
      status: "processing",
      protocol: "2026-000241",
      createdAt: now - 1 * DAY,
      updatedAt: now - 1 * DAY + 3600_000,
      timeline: [
        { label: "Solicitação recebida", at: now - 1 * DAY },
        { label: "Encaminhada ao colegiado do curso", at: now - 1 * DAY + 3600_000 },
      ],
      meta: { Disciplina: "Cálculo Aplicado", Prazo: "até 5 dias úteis" },
    },
  ],
  chat: [
    {
      id: "seed-chat-1",
      role: "assistant",
      at: now - 1000,
      text: "Olá, Maria! Sou seu assistente acadêmico. Já analisei seu desempenho, pendências e oportunidades. Como posso ajudar agora?",
      suggestions: [
        "Posso me formar antes?",
        "Emitir meu histórico escolar",
        "Como está meu desempenho?",
        "Qual o valor da próxima mensalidade?",
      ],
    },
  ],
};
