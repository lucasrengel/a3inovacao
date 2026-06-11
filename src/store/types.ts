export type View = "home" | "assistant" | "simulation" | "documents" | "tracking";

export type RequestStatus = "pending" | "processing" | "completed" | "canceled";

export type RequestKind = "document" | "simulation" | "academic";

export interface TimelineEntry {
  label: string;
  at: number;
}

export interface AppRequest {
  id: string;
  kind: RequestKind;
  title: string;
  description: string;
  status: RequestStatus;
  protocol: string;
  createdAt: number;
  updatedAt: number;
  timeline: TimelineEntry[];
  /** Document catalog id when kind === "document" */
  documentId?: string;
  /** Generated, downloadable plain-text artifact */
  artifact?: string;
  meta?: Record<string, string>;
}

export interface ChatAction {
  type: "navigate" | "emitDocument";
  label: string;
  view?: View;
  documentId?: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  at: number;
  suggestions?: string[];
  action?: ChatAction;
}

export type DisciplineStatus = "completed" | "in_progress" | "pending";

export interface Discipline {
  code: string;
  name: string;
  credits: number;
  status: DisciplineStatus;
  grade?: number;
  semester: number;
}

export interface Student {
  name: string;
  course: string;
  registration: string;
  semester: number;
  cra: number;
  credits: number;
  totalCredits: number;
  attendance: number;
  financialStatus: "regular" | "pending";
  nextTuition: number;
  nextTuitionDue: string;
}

export interface AppState {
  view: View;
  student: Student;
  disciplines: Discipline[];
  requests: AppRequest[];
  chat: ChatMessage[];
}
