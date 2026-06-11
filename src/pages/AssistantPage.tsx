import { useEffect, useRef, useState } from "react";
import {
  Send,
  Sparkles,
  FileText,
  TrendingUp,
  ClipboardList,
  ArrowUpRight,
  Bot,
  Wallet,
  GraduationCap,
} from "lucide-react";
import { useStore } from "../store/AppStore";
import { Card, Button, IconBadge, cn } from "../components/ui";
import { relativeTime } from "../lib/format";
import type { ChatAction } from "../store/types";

const capabilities = [
  { icon: TrendingUp, label: "Projeção de formação" },
  { icon: FileText, label: "Emissão de documentos" },
  { icon: GraduationCap, label: "Desempenho e notas" },
  { icon: Wallet, label: "Situação financeira" },
];

const examplePrompts = [
  "Posso me formar antes?",
  "Emitir meu histórico escolar",
  "Como está meu desempenho?",
  "Qual o valor da próxima mensalidade?",
  "Acompanhar minhas solicitações",
];

export function AssistantPage() {
  const { chat, sendUserMessage, navigate, emitDocument } = useStore();
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [chat.length, typing]);

  const send = async (text: string) => {
    if (!text.trim() || typing) return;
    setInput("");
    setTyping(true);
    await sendUserMessage(text);
    setTyping(false);
  };

  const runAction = (action: ChatAction) => {
    if (action.type === "navigate" && action.view) {
      navigate(action.view);
    } else if (action.type === "emitDocument" && action.documentId) {
      emitDocument(action.documentId);
      navigate("tracking");
    }
  };

  const lastMessage = chat[chat.length - 1];
  const suggestions =
    lastMessage?.role === "assistant" && !typing ? lastMessage.suggestions : undefined;

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
      {/* CHAT */}
      <Card className="flex h-[calc(100vh-180px)] min-h-[520px] flex-col overflow-hidden xl:col-span-2">
        {/* header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-indigo-500 text-white">
                <Bot size={22} />
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-400" />
            </div>
            <div>
              <p className="font-bold text-slate-900">Assistente Acadêmico</p>
              <p className="flex items-center gap-1.5 text-xs text-emerald-600">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Online · responde em segundos
              </p>
            </div>
          </div>
          <IconBadge icon={Sparkles} tone="brand" />
        </div>

        {/* messages */}
        <div ref={scrollRef} className="scroll-thin flex-1 space-y-5 overflow-y-auto px-4 py-6 sm:px-6">
          {chat.map((m) => (
            <div
              key={m.id}
              className={cn("flex animate-rise gap-3", m.role === "user" ? "flex-row-reverse" : "flex-row")}
            >
              <div
                className={cn(
                  "grid h-9 w-9 shrink-0 place-items-center rounded-xl text-white",
                  m.role === "user"
                    ? "bg-slate-700"
                    : "bg-gradient-to-br from-brand-500 to-indigo-500",
                )}
              >
                {m.role === "user" ? <span className="text-xs font-bold">EU</span> : <Bot size={18} />}
              </div>
              <div className={cn("max-w-[80%] space-y-2", m.role === "user" && "items-end text-right")}>
                <div
                  className={cn(
                    "inline-block rounded-2xl px-4 py-3 text-sm leading-relaxed",
                    m.role === "user"
                      ? "rounded-tr-sm bg-brand-600 text-white"
                      : "rounded-tl-sm bg-slate-100 text-slate-700",
                  )}
                >
                  {m.text}
                </div>
                {m.action && (
                  <div>
                    <Button size="sm" icon={ArrowUpRight} onClick={() => runAction(m.action!)}>
                      {m.action.label}
                    </Button>
                  </div>
                )}
                <p className="text-[11px] text-slate-400">{relativeTime(m.at)}</p>
              </div>
            </div>
          ))}

          {typing && (
            <div className="flex animate-fade-in gap-3">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-indigo-500 text-white">
                <Bot size={18} />
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-tl-sm bg-slate-100 px-4 py-4 text-slate-400">
                <span className="typing-dot" />
                <span className="typing-dot" />
                <span className="typing-dot" />
              </div>
            </div>
          )}
        </div>

        {/* suggestions + input */}
        <div className="border-t border-slate-100 px-4 py-4 sm:px-6">
          {suggestions && suggestions.length > 0 && (
            <div className="mb-3 flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="rounded-full bg-brand-50 px-3 py-1.5 text-xs font-medium text-brand-700 ring-1 ring-inset ring-brand-100 transition-colors hover:bg-brand-100"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Digite sua solicitação..."
              className="h-12 flex-1 rounded-2xl bg-slate-100 px-4 text-sm text-slate-800 outline-none ring-1 ring-transparent transition-shadow placeholder:text-slate-400 focus:bg-white focus:ring-brand-400"
            />
            <Button type="submit" size="lg" className="aspect-square px-0" disabled={!input.trim() || typing} aria-label="Enviar">
              <Send size={18} />
            </Button>
          </form>
        </div>
      </Card>

      {/* SIDE PANEL */}
      <div className="space-y-6">
        <Card className="overflow-hidden">
          <div className="bg-gradient-to-br from-brand-600 to-indigo-700 p-6 text-white">
            <Sparkles size={24} />
            <h3 className="mt-3 text-lg font-bold">Assistente que resolve</h3>
            <p className="mt-1 text-sm text-white/80">
              Conectado ao seu histórico, financeiro e grade — entende o contexto e executa ações.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 p-5">
            {capabilities.map((c) => {
              const Icon = c.icon;
              return (
                <div key={c.label} className="rounded-2xl bg-slate-50 p-3 ring-1 ring-slate-100">
                  <IconBadge icon={Icon} tone="brand" className="h-9 w-9" size={16} />
                  <p className="mt-2 text-xs font-medium text-slate-600">{c.label}</p>
                </div>
              );
            })}
          </div>
        </Card>

        <Card className="p-6">
          <p className="mb-3 text-sm font-semibold text-slate-900">Experimente perguntar</p>
          <div className="space-y-2">
            {examplePrompts.map((p) => (
              <button
                key={p}
                onClick={() => send(p)}
                disabled={typing}
                className="flex w-full items-center justify-between gap-2 rounded-xl border border-slate-100 px-4 py-2.5 text-left text-sm text-slate-600 transition-colors hover:border-brand-200 hover:bg-brand-50 disabled:opacity-50"
              >
                {p}
                <ArrowUpRight size={15} className="shrink-0 text-brand-500" />
              </button>
            ))}
          </div>
          <button
            onClick={() => navigate("tracking")}
            className="mt-4 flex w-full items-center justify-center gap-2 text-xs font-semibold text-slate-500 hover:text-brand-600"
          >
            <ClipboardList size={14} /> Ver solicitações geradas pela IA
          </button>
        </Card>
      </div>
    </div>
  );
}
