import { Menu, Bell, GraduationCap } from "lucide-react";
import { useStore } from "../../store/AppStore";
import { getNavItem } from "./nav";
import { Badge } from "../ui";

export function Topbar({ onMenu }: { onMenu: () => void }) {
  const { view, student, requests, navigate } = useStore();
  const nav = getNavItem(view);
  const active = requests.filter(
    (r) => r.status === "processing" || r.status === "pending",
  ).length;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <button
            onClick={onMenu}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50 lg:hidden"
            aria-label="Abrir menu"
          >
            <Menu size={20} />
          </button>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="truncate text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                {nav.label}
              </h2>
              <span className="hidden rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-500 sm:inline">
                {nav.figure}
              </span>
            </div>
            <p className="truncate text-xs text-slate-500 sm:text-sm">{nav.description}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Badge tone="brand" className="hidden sm:inline-flex">
            <GraduationCap size={14} />
            {student.semester}º semestre
          </Badge>

          <button
            onClick={() => navigate("tracking")}
            className="relative grid h-10 w-10 place-items-center rounded-xl text-slate-600 ring-1 ring-slate-200 transition-colors hover:bg-slate-50"
            aria-label="Notificações"
          >
            <Bell size={18} />
            {active > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
                {active}
              </span>
            )}
          </button>

          <div className="flex items-center gap-2.5 rounded-2xl bg-white py-1.5 pl-1.5 pr-3 ring-1 ring-slate-200">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-indigo-500 text-sm font-bold text-white">
              {student.name
                .split(" ")
                .map((n) => n[0])
                .slice(0, 2)
                .join("")}
            </div>
            <div className="hidden leading-tight sm:block">
              <p className="text-sm font-semibold text-slate-900">{student.name.split(" ")[0]}</p>
              <p className="text-[11px] text-slate-500">Aluno(a)</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
