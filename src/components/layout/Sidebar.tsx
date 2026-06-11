import { Brain, X, RotateCcw } from "lucide-react";
import { useStore } from "../../store/AppStore";
import { navItems } from "./nav";
import { cn } from "../ui";

export function Sidebar({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { view, student, navigate, requests, resetDemo } = useStore();
  const active = requests.filter(
    (r) => r.status === "processing" || r.status === "pending",
  ).length;

  return (
    <>
      {/* Mobile backdrop */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm transition-opacity lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={onClose}
      />

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-ink-900 text-slate-300 transition-transform duration-300 lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        {/* Brand */}
        <div className="flex items-center justify-between px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-indigo-500 text-white shadow-lg shadow-brand-600/30">
              <Brain size={22} />
            </div>
            <div>
              <p className="text-base font-bold tracking-tight text-white">Campus</p>
              <p className="-mt-0.5 text-xs font-medium text-brand-300">Inteligente</p>
            </div>
          </div>
          <button
            className="grid h-9 w-9 place-items-center rounded-xl text-slate-400 hover:bg-white/10 lg:hidden"
            onClick={onClose}
            aria-label="Fechar menu"
          >
            <X size={20} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 space-y-1 px-4">
          <p className="px-3 pb-2 pt-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Plataforma
          </p>
          {navItems.map((item) => {
            const isActive = view === item.view;
            const Icon = item.icon;
            const showBadge = item.view === "tracking" && active > 0;
            return (
              <button
                key={item.view}
                onClick={() => {
                  navigate(item.view);
                  onClose();
                }}
                className={cn(
                  "group flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-sm font-medium transition-all",
                  isActive
                    ? "bg-gradient-to-r from-brand-600 to-indigo-600 text-white shadow-lg shadow-brand-900/40"
                    : "text-slate-400 hover:bg-white/5 hover:text-white",
                )}
              >
                <span
                  className={cn(
                    "grid h-9 w-9 shrink-0 place-items-center rounded-xl transition-colors",
                    isActive ? "bg-white/20" : "bg-white/5 group-hover:bg-white/10",
                  )}
                >
                  <Icon size={18} />
                </span>
                <span className="flex-1 text-left">{item.label}</span>
                {showBadge && (
                  <span className="grid h-5 min-w-5 place-items-center rounded-full bg-amber-400 px-1.5 text-[11px] font-bold text-amber-950">
                    {active}
                  </span>
                )}
                {isActive && !showBadge && (
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Footer / profile */}
        <div className="space-y-3 p-4">
          <div className="rounded-2xl bg-white/5 p-3 ring-1 ring-white/10">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-indigo-400 text-sm font-bold text-white">
                {student.name
                  .split(" ")
                  .map((n) => n[0])
                  .slice(0, 2)
                  .join("")}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-white">{student.name}</p>
                <p className="truncate text-xs text-slate-400">Matrícula {student.registration}</p>
              </div>
            </div>
          </div>
          <button
            onClick={resetDemo}
            className="flex w-full items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-slate-500 transition-colors hover:bg-white/5 hover:text-slate-300"
          >
            <RotateCcw size={14} />
            Reiniciar demonstração
          </button>
        </div>
      </aside>
    </>
  );
}
