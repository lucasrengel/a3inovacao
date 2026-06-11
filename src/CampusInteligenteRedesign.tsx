import {
  User,
  Brain,
  FileText,
  GraduationCap,
  Wallet,
  BarChart3,
  BookOpen,
  Headphones,
  Settings,
  Clock3,
  CheckCircle2,
  TrendingUp,
  Send,
  Bot,
  HeartPulse,
  Landmark,
  Activity,
  Target,
  BadgeCheck,
  CalendarDays,
  CircleDollarSign,
} from "lucide-react";

export default function CampusInteligenteRedesign() {
  const quickActions = [
    { title: "Documentos", icon: FileText },
    { title: "Matrícula", icon: GraduationCap },
    { title: "Financeiro", icon: Wallet },
    { title: "Simulações", icon: BarChart3 },
    { title: "Biblioteca", icon: BookOpen },
    { title: "Suporte", icon: Headphones },
    { title: "Professores", icon: User },
    { title: "Configurações", icon: Settings },
  ];

  const aiCards = [
    {
      title: "Risco de evasão detectado",
      text: "A IA identificou queda de rendimento em Estrutura de Dados e sugere monitoria personalizada.",
      color: "bg-red-50 border-red-200",
    },
    {
      title: "Plano inteligente de formação",
      text: "Você pode concluir o curso 1 semestre antes ao reorganizar sua grade.",
      color: "bg-orange-50 border-orange-200",
    },
    {
      title: "Oportunidade acadêmica",
      text: "Nova vaga de iniciação científica compatível com seu desempenho acadêmico.",
      color: "bg-green-50 border-green-200",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f4f6fb] text-slate-800">
      {/* HEADER */}
      <header className="bg-gradient-to-r from-violet-700 via-purple-600 to-indigo-600 text-white px-8 py-5 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/15 flex items-center justify-center backdrop-blur-sm">
                <Brain size={22} />
              </div>

              <h1 className="text-2xl font-bold">
                Campus Inteligente
              </h1>
            </div>
            <p className="text-sm text-violet-100">
              Plataforma Acadêmica Inteligente com automação e IA contextual
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="bg-white/15 px-4 py-2 rounded-xl backdrop-blur-sm">
              <p className="text-xs text-violet-100">Semestre Atual</p>
              <p className="font-semibold">4º Semestre</p>
            </div>

            <div className="bg-white rounded-2xl px-4 py-2 text-slate-800 shadow-md flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-violet-100 flex items-center justify-center text-violet-700">
                <User size={22} />
              </div>

              <div>
                <p className="text-xs text-slate-500">Aluno</p>
                <p className="font-semibold">Maria Silva</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="p-8 space-y-8">
        {/* HERO */}
        <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
            <div className="absolute right-0 top-0 w-56 h-56 bg-white/10 rounded-full blur-3xl" />

            <div className="relative z-10 space-y-5">
              <div>
                <h2 className="text-4xl font-bold">Olá, Maria 👋</h2>
                <p className="text-violet-100 mt-2 max-w-2xl">
                  Seu assistente acadêmico inteligente já analisou seu desempenho,
                  pendências e oportunidades acadêmicas em tempo real.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <button className="bg-white text-violet-700 font-semibold px-6 py-3 rounded-2xl shadow-lg hover:scale-105 transition">
                  Conversar com IA
                </button>

                <button className="bg-white/10 border border-white/20 backdrop-blur-md px-6 py-3 rounded-2xl hover:bg-white/20 transition">
                  Simular Formação
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm text-violet-100">CRA</p>
                      <h3 className="text-3xl font-bold mt-1">8.5</h3>
                    </div>

                    <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center">
                      <Target size={20} />
                    </div>
                  </div>

                  <p className="text-xs text-violet-200">
                    Excelente desempenho acadêmico
                  </p>
                </div>

                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm text-violet-100">Créditos</p>
                      <h3 className="text-3xl font-bold mt-1">130</h3>
                    </div>

                    <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center">
                      <BadgeCheck size={20} />
                    </div>
                  </div>

                  <p className="text-xs text-violet-200">
                    Créditos concluídos com sucesso
                  </p>
                </div>

                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm text-violet-100">Presença</p>
                      <h3 className="text-3xl font-bold mt-1">96%</h3>
                    </div>

                    <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center">
                      <CalendarDays size={20} />
                    </div>
                  </div>

                  <p className="text-xs text-violet-200">
                    Frequência acima da média
                  </p>
                </div>

                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm text-violet-100">Financeiro</p>
                      <h3 className="text-2xl font-bold text-green-300 mt-1">
                        Regular
                      </h3>
                    </div>

                    <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center">
                      <CircleDollarSign size={20} />
                    </div>
                  </div>

                  <p className="text-xs text-violet-200">
                    Nenhuma pendência identificada
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* AI SIDEBAR */}
          <div className="bg-white rounded-3xl p-6 shadow-md border border-slate-200">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold">Insights da IA</h3>
                <p className="text-sm text-slate-500">
                  Análises automáticas em tempo real
                </p>
              </div>

              <div className="w-10 h-10 rounded-2xl bg-violet-100 flex items-center justify-center text-violet-700">
                <Brain size={20} />
              </div>
            </div>

            <div className="space-y-4">
              {aiCards.map((card) => (
                <div
                  key={card.title}
                  className={`rounded-2xl border p-4 ${card.color}`}
                >
                  <h4 className="font-semibold mb-1">{card.title}</h4>
                  <p className="text-sm text-slate-600">{card.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MAIN GRID */}
        <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* PROGRESS */}
          <div className="xl:col-span-2 bg-white rounded-3xl p-6 shadow-md border border-slate-200">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold">Progresso Acadêmico</h3>
                <p className="text-slate-500 text-sm">
                  Análise completa da sua jornada universitária
                </p>
              </div>

              <span className="bg-violet-100 text-violet-700 px-4 py-2 rounded-full text-sm font-semibold">
                Análise e Desenvolvimento de Sistemas
              </span>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-sm">
                <span>Conclusão do curso</span>
                <span className="font-semibold">65%</span>
              </div>

              <div className="w-full bg-slate-200 h-4 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-violet-600 to-indigo-600 h-full w-[65%] rounded-full" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
              {[
                ["3", "Semestres restantes", "bg-orange-500", Clock3],
                ["70", "Créditos pendentes", "bg-cyan-500", FileText],
                ["14", "Disciplinas concluídas", "bg-emerald-500", CheckCircle2],
                ["92%", "Chance de conclusão", "bg-violet-500", TrendingUp],
              ].map(([value, label, color, Icon]) => (
                <div
                  key={label}
                  className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-5 shadow-sm hover:shadow-md transition"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <p className="text-sm text-slate-500 font-medium">
                        {label}
                      </p>

                      <h4 className="text-4xl font-bold mt-3 tracking-tight text-slate-800">
                        {value}
                      </h4>
                    </div>

                    <div
                      className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center text-white shadow-lg`}
                    >
                      <Icon size={24} />
                    </div>
                  </div>

                  <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div className={`h-full ${color} rounded-full w-[70%]`} />
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-slate-200 rounded-2xl p-5">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold">Disciplinas Atuais</h4>
                  <span className="text-xs bg-violet-100 text-violet-700 px-3 py-1 rounded-full">
                    4º Semestre
                  </span>
                </div>

                <div className="space-y-3">
                  {[
                    "Programação Web",
                    "Estrutura de Dados",
                    "Sistemas Operacionais",
                    "Banco de Dados",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center justify-between bg-slate-50 rounded-xl p-3"
                    >
                      <span>{item}</span>
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                        Em andamento
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-slate-200 rounded-2xl p-5">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold">Simulações Inteligentes</h4>
                  <span className="text-xs bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full">
                    IA ativa
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="bg-slate-50 rounded-xl p-4 min-h-[92px] flex flex-col justify-between">
                    <p className="font-medium">Trancar uma disciplina</p>
                    <p className="text-sm text-slate-500 mt-1">
                      Impacto estimado: +1 semestre na formação
                    </p>
                  </div>

                  <div className="bg-slate-50 rounded-xl p-4 min-h-[92px] flex flex-col justify-between">
                    <p className="font-medium">Aumentar carga horária</p>
                    <p className="text-sm text-slate-500 mt-1">
                      Possível conclusão antecipada em 6 meses
                    </p>
                  </div>

                  <div className="bg-slate-50 rounded-xl p-4 min-h-[92px] flex flex-col justify-between">
                    <p className="font-medium">Troca de curso</p>
                    <p className="text-sm text-slate-500 mt-1">
                      48 créditos podem ser aproveitados automaticamente
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ASSISTANT */}
          <div className="bg-[#101828] text-white rounded-3xl p-6 shadow-xl flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="flex items-center gap-2">
                  <Bot size={22} className="text-violet-400" />
                  <h3 className="text-xl font-bold">Assistente IA</h3>
                </div>
                <p className="text-sm text-slate-400">
                  Atendimento contextual em tempo real
                </p>
              </div>

              <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
            </div>

            <div className="flex-1 space-y-4 overflow-hidden">
              <div className="bg-white/5 rounded-2xl p-4 min-h-[90px] flex flex-col justify-center">
                <p className="text-sm text-slate-300">
                  “Posso me formar antes?”
                </p>
              </div>

              <div className="bg-violet-600 rounded-2xl p-4 ml-6 min-h-[90px] flex items-center">
                <p className="text-sm">
                  Sim. A IA identificou uma combinação de disciplinas que
                  reduz seu tempo de formação em 1 semestre.
                </p>
              </div>

              <div className="bg-white/5 rounded-2xl p-4 min-h-[90px] flex flex-col justify-center">
                <p className="text-sm text-slate-300">
                  “Emitir meu histórico escolar.”
                </p>
              </div>

              <div className="bg-violet-600 rounded-2xl p-4 ml-6 min-h-[90px] flex items-center">
                <p className="text-sm">
                  Documento gerado instantaneamente e enviado para seu e-mail.
                </p>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <input
                placeholder="Digite sua solicitação..."
                className="flex-1 bg-white/10 border border-white/10 rounded-2xl px-4 py-3 outline-none"
              />

              <button className="bg-violet-600 hover:bg-violet-500 px-5 rounded-2xl font-semibold transition">
                <Send size={18} />
              </button>
            </div>
          </div>
        </section>

        {/* QUICK ACTIONS */}
        <section className="bg-white rounded-3xl p-6 shadow-md border border-slate-200">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold">Ações Inteligentes</h3>
              <p className="text-sm text-slate-500">
                Serviços automatizados e integrados
              </p>
            </div>

            <button className="text-violet-700 font-semibold">
              Ver todas
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-8 gap-4">
            {quickActions.map((action) => {
              const Icon = action.icon;

              return (
              <button
                key={action.title}
                className="border border-slate-200 rounded-2xl p-5 hover:border-violet-400 hover:shadow-md transition bg-slate-50 text-center min-h-[140px] flex flex-col items-center justify-center"
              >
                <div className="w-12 h-12 mx-auto rounded-2xl bg-violet-100 mb-4 flex items-center justify-center text-violet-700">
                  <Icon size={22} />
                </div>
                <p className="font-medium text-sm">{action.title}</p>
              </button>
              );
            })}
          </div>
        </section>

        {/* EXTRA FEATURES */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl p-6 shadow-md border border-slate-200">
            <h3 className="text-xl font-bold mb-4">Central Financeira Inteligente</h3>

            <div className="space-y-4">
              <div className="bg-slate-50 rounded-2xl p-4">
                <p className="font-medium">Próxima mensalidade</p>
                <p className="text-3xl font-bold mt-2">R$ 842</p>
                <p className="text-sm text-green-600 mt-1">
                  Desconto disponível para pagamento antecipado
                </p>
              </div>

              <button className="w-full bg-violet-600 text-white py-3 rounded-2xl font-semibold">
                Negociar / Parcelar
              </button>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-md border border-slate-200">
            <h3 className="text-xl font-bold mb-4">Bem-estar Acadêmico</h3>

            <div className="space-y-4">
              <div className="border border-slate-200 rounded-2xl p-4">
                <p className="font-medium">Carga acadêmica</p>
                <p className="text-sm text-slate-500 mt-1">
                  A IA detectou uma carga elevada nas próximas 2 semanas.
                </p>
              </div>

              <div className="border border-slate-200 rounded-2xl p-4">
                <p className="font-medium">Sugestão automática</p>
                <p className="text-sm text-slate-500 mt-1">
                  Reorganizar horários para evitar conflitos e reduzir estresse.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-6 text-white shadow-xl">
            <h3 className="text-xl font-bold mb-4">Indicadores da Instituição</h3>

            <div className="space-y-4">
              <div className="bg-white/5 rounded-2xl p-4 min-h-[90px] flex flex-col justify-center">
                <p className="text-sm text-slate-400">Tempo médio de atendimento</p>
                <p className="text-3xl font-bold">2 min</p>
              </div>

              <div className="bg-white/5 rounded-2xl p-4 min-h-[90px] flex flex-col justify-center">
                <p className="text-sm text-slate-400">Processos automatizados</p>
                <p className="text-3xl font-bold">87%</p>
              </div>

              <div className="bg-white/5 rounded-2xl p-4 min-h-[90px] flex flex-col justify-center">
                <p className="text-sm text-slate-400">Redução de papel</p>
                <p className="text-3xl font-bold">-72%</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}