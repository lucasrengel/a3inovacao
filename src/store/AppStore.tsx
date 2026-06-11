import {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  type ReactNode,
} from "react";
import type { AppRequest, AppState, ChatMessage, View } from "./types";
import { initialState } from "./seed";
import { respond } from "../lib/assistant";
import { generateArtifact } from "../lib/documents";
import { newProtocol, uid } from "../lib/format";

const STORAGE_KEY = "campus-inteligente:v1";

type Action =
  | { type: "SET_VIEW"; view: View }
  | { type: "ADD_CHAT"; message: ChatMessage }
  | { type: "ADD_REQUEST"; request: AppRequest }
  | {
      type: "UPDATE_REQUEST";
      id: string;
      patch: Partial<AppRequest>;
      timelineLabel?: string;
    }
  | { type: "CANCEL_REQUEST"; id: string }
  | { type: "RESET" };

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "SET_VIEW":
      return { ...state, view: action.view };
    case "ADD_CHAT":
      return { ...state, chat: [...state.chat, action.message] };
    case "ADD_REQUEST":
      return { ...state, requests: [action.request, ...state.requests] };
    case "UPDATE_REQUEST":
      return {
        ...state,
        requests: state.requests.map((r) =>
          r.id === action.id
            ? {
                ...r,
                ...action.patch,
                updatedAt: Date.now(),
                timeline: action.timelineLabel
                  ? [...r.timeline, { label: action.timelineLabel, at: Date.now() }]
                  : r.timeline,
              }
            : r,
        ),
      };
    case "CANCEL_REQUEST":
      return {
        ...state,
        requests: state.requests.map((r) =>
          r.id === action.id && (r.status === "pending" || r.status === "processing")
            ? {
                ...r,
                status: "canceled",
                updatedAt: Date.now(),
                timeline: [...r.timeline, { label: "Solicitação cancelada", at: Date.now() }],
              }
            : r,
        ),
      };
    case "RESET":
      return initialState;
    default:
      return state;
  }
}

function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialState;
    const parsed = JSON.parse(raw) as AppState;
    if (!parsed.student || !Array.isArray(parsed.requests)) return initialState;
    return { ...initialState, ...parsed, view: "home" };
  } catch {
    return initialState;
  }
}

interface StoreValue extends AppState {
  navigate: (view: View) => void;
  sendUserMessage: (text: string) => Promise<void>;
  emitDocument: (documentId: string) => string;
  saveSimulation: (title: string, description: string, artifact: string, meta: Record<string, string>) => void;
  createAcademicRequest: (title: string, description: string, meta?: Record<string, string>) => void;
  cancelRequest: (id: string) => void;
  downloadRequest: (req: AppRequest) => void;
  resetDemo: () => void;
}

const StoreContext = createContext<StoreValue | null>(null);

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadState);

  // Keep the freshest state available inside async callbacks.
  const stateRef = useRef(state);

  // Sync the ref and persist to localStorage on every change.
  useEffect(() => {
    stateRef.current = state;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* storage unavailable — ignore */
    }
  }, [state]);

  const navigate = useCallback((view: View) => dispatch({ type: "SET_VIEW", view }), []);

  const completeDocument = useCallback(
    (id: string, documentId: string, protocol: string) => {
      const current = stateRef.current.requests.find((r) => r.id === id);
      // Respect a cancel that happened while the timer was pending.
      if (!current || current.status === "canceled" || current.status === "completed") return;
      const { student, disciplines } = stateRef.current;
      const artifact = generateArtifact(documentId, student, disciplines, protocol);
      dispatch({
        type: "UPDATE_REQUEST",
        id,
        patch: { status: "completed", artifact },
        timelineLabel: "Documento emitido e assinado digitalmente",
      });
    },
    [],
  );

  const emitDocument = useCallback(
    (documentId: string): string => {
      // Avoid importing the catalog twice; eta lives there.
      const etaMap: Record<string, number> = {
        historico: 4200,
        matricula: 2600,
        frequencia: 2600,
        vinculo: 2400,
        ementa: 5200,
        conclusao: 3200,
      };
      const nameMap: Record<string, string> = {
        historico: "Histórico Escolar",
        matricula: "Declaração de Matrícula",
        frequencia: "Comprovante de Frequência",
        vinculo: "Atestado de Vínculo",
        ementa: "Ementa das Disciplinas",
        conclusao: "Declaração de Conclusão",
      };
      const id = uid("req");
      const protocol = newProtocol();
      const eta = etaMap[documentId] ?? 3000;
      const request: AppRequest = {
        id,
        kind: "document",
        documentId,
        protocol,
        title: nameMap[documentId] ?? "Documento Acadêmico",
        description: "Emissão automática solicitada via plataforma.",
        status: "processing",
        createdAt: Date.now(),
        updatedAt: Date.now(),
        timeline: [{ label: "Solicitação recebida", at: Date.now() }],
      };
      dispatch({ type: "ADD_REQUEST", request });
      window.setTimeout(() => {
        if (stateRef.current.requests.find((r) => r.id === id)?.status !== "processing") return;
        dispatch({
          type: "UPDATE_REQUEST",
          id,
          patch: {},
          timelineLabel: "Validação automática de dados acadêmicos",
        });
      }, Math.min(1200, eta / 2));
      window.setTimeout(() => completeDocument(id, documentId, protocol), eta);
      return id;
    },
    [completeDocument],
  );

  const saveSimulation = useCallback(
    (title: string, description: string, artifact: string, meta: Record<string, string>) => {
      const request: AppRequest = {
        id: uid("req"),
        kind: "simulation",
        protocol: newProtocol(),
        title,
        description,
        status: "completed",
        createdAt: Date.now(),
        updatedAt: Date.now(),
        artifact,
        meta,
        timeline: [
          { label: "Cenário simulado pela IA", at: Date.now() },
          { label: "Projeção salva no histórico", at: Date.now() },
        ],
      };
      dispatch({ type: "ADD_REQUEST", request });
    },
    [],
  );

  const createAcademicRequest = useCallback(
    (title: string, description: string, meta?: Record<string, string>) => {
      const request: AppRequest = {
        id: uid("req"),
        kind: "academic",
        protocol: newProtocol(),
        title,
        description,
        status: "pending",
        createdAt: Date.now(),
        updatedAt: Date.now(),
        meta,
        timeline: [{ label: "Solicitação recebida", at: Date.now() }],
      };
      dispatch({ type: "ADD_REQUEST", request });
      window.setTimeout(() => {
        if (stateRef.current.requests.find((r) => r.id === request.id)?.status !== "pending") return;
        dispatch({
          type: "UPDATE_REQUEST",
          id: request.id,
          patch: { status: "processing" },
          timelineLabel: "Encaminhada ao setor responsável",
        });
      }, 2000);
    },
    [],
  );

  const cancelRequest = useCallback((id: string) => dispatch({ type: "CANCEL_REQUEST", id }), []);

  const sendUserMessage = useCallback(async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    dispatch({
      type: "ADD_CHAT",
      message: { id: uid("msg"), role: "user", text: trimmed, at: Date.now() },
    });
    await delay(650 + Math.random() * 500);
    const { student, disciplines } = stateRef.current;
    const reply = respond(trimmed, student, disciplines);
    dispatch({
      type: "ADD_CHAT",
      message: {
        id: uid("msg"),
        role: "assistant",
        text: reply.text,
        at: Date.now(),
        suggestions: reply.suggestions,
        action: reply.action,
      },
    });
  }, []);

  const downloadRequest = useCallback((req: AppRequest) => {
    const content = req.artifact ?? "Documento em processamento.";
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${req.title.replace(/\s+/g, "_")}_${req.protocol}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }, []);

  const resetDemo = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    dispatch({ type: "RESET" });
  }, []);

  // Re-arm any document requests left "processing" by a previous session.
  const rearmed = useRef(false);
  useEffect(() => {
    if (rearmed.current) return;
    rearmed.current = true;
    stateRef.current.requests
      .filter((r) => r.status === "processing" && r.kind === "document" && r.documentId)
      .forEach((r) => {
        window.setTimeout(() => completeDocument(r.id, r.documentId!, r.protocol), 1500);
      });
  }, [completeDocument]);

  const value = useMemo<StoreValue>(
    () => ({
      ...state,
      navigate,
      sendUserMessage,
      emitDocument,
      saveSimulation,
      createAcademicRequest,
      cancelRequest,
      downloadRequest,
      resetDemo,
    }),
    [
      state,
      navigate,
      sendUserMessage,
      emitDocument,
      saveSimulation,
      createAcademicRequest,
      cancelRequest,
      downloadRequest,
      resetDemo,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within AppProvider");
  return ctx;
}
