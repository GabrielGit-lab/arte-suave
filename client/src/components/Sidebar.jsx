import React from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  ClipboardCheck, 
  Users, 
  Award, 
  Scale, 
  BarChart3,
  UserCheck,
  ShieldCheck,
  FileText,
  Trophy,
  GitFork,
  X,
  RefreshCw,
  Building2
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Sidebar({ activeTab, setActiveTab, mobileOpen, setMobileOpen }) {
  const { user, login } = useAuth();
  const isProfessor = user?.role === 'professor';

  const menuItems = [
    {
      id: 'dashboard',
      label: 'Painel Geral',
      kanji: '主',
      icon: LayoutDashboard,
      badge: null,
      desc: 'Visão geral e métricas'
    },
    {
      id: 'lineage',
      label: 'Árvore Genealógica',
      kanji: '系',
      icon: GitFork,
      badge: 'Linhagens',
      desc: 'Origens e grandes mestres'
    },
    {
      id: 'tutorials',
      label: 'Biblioteca de Posições',
      kanji: '技',
      icon: BookOpen,
      badge: 'Vídeo/Fotos',
      desc: 'Técnicas passo a passo'
    },
    {
      id: 'attendance',
      label: 'Controle de Presença',
      kanji: '席',
      icon: ClipboardCheck,
      badge: isProfessor ? 'Chamada' : 'Minhas Aulas',
      desc: 'Assinatura de treinos'
    },
    {
      id: 'students',
      label: isProfessor ? 'Cadastro de Alunos' : 'Comunidade / Perfil',
      kanji: '門',
      icon: Users,
      badge: null,
      desc: 'Perfis e históricos'
    },
    {
      id: 'team',
      label: isProfessor ? 'Gestão da Equipe / CT' : 'Minha Equipe',
      kanji: '団',
      icon: Building2,
      badge: 'CT',
      desc: isProfessor ? 'Liderança, código e filiais' : 'Dojô e filiação'
    },
    {
      id: 'graduations',
      label: 'Gestão de Graduação',
      kanji: '段',
      icon: Award,
      badge: 'CBJJ',
      desc: 'Faixas e graus'
    },
    {
      id: 'physical',
      label: 'Dados Físicos & Peso',
      kanji: '体',
      icon: Scale,
      badge: 'IBJJF',
      desc: 'Pesagem e evolução'
    },
    {
      id: 'reports',
      label: 'Relatórios & Estatísticas',
      kanji: '計',
      icon: BarChart3,
      badge: null,
      desc: 'Frequência e ranking'
    },
    {
      id: 'tournaments',
      label: 'Federações & Campeonatos',
      kanji: '合',
      icon: Trophy,
      badge: 'Mundial',
      desc: 'IBJJF, CBJJ, ADCC & Chaves'
    },
    {
      id: 'rules',
      label: 'Manual de Regras CBJJ',
      kanji: '規',
      icon: FileText,
      badge: '2026',
      desc: 'Pontos, golpes e faltas'
    },
  ];

  const handleSelect = (id) => {
    setActiveTab(id);
    if (setMobileOpen) setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/85 md:hidden backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside className={`
        fixed md:sticky top-0 md:top-16 left-0 z-50 md:z-40
        w-68 max-w-[85vw] md:w-60 h-full md:h-[calc(100vh-4rem)]
        bg-[#09090b] border-r border-zinc-800/80
        transition-transform duration-300 ease-in-out
        ${mobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full md:translate-x-0'}
        flex flex-col justify-between p-3 overflow-y-auto
      `}>
        <div className="space-y-1">
          {/* Mobile drawer header */}
          <div className="flex md:hidden items-center justify-between px-3 py-2 border-b border-zinc-800 mb-2">
            <div className="flex items-center gap-2">
              <img
                src="/kimono-realistic.jpg"
                alt="Arte Suave"
                className="w-7 h-7 rounded-md object-cover border border-zinc-800 kimono-float"
              />
              <span className="font-bold text-zinc-100 text-sm uppercase tracking-wider">Arte Suave</span>
            </div>
            <button
              onClick={() => setMobileOpen(false)}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900 transition"
              aria-label="Fechar menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Demo Switcher on mobile inside sidebar */}
          <div className="lg:hidden p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800 mb-3 text-xs">
            <div className="flex items-center gap-1.5 text-zinc-400 font-medium mb-2 text-[11px]">
              <RefreshCw className="w-3 h-3 text-zinc-400" />
              <span>Alternar perfil de teste:</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => {
                  login('professor@artesuave.com', 'senha123');
                  setMobileOpen(false);
                }}
                className={`px-2 py-1.5 rounded-lg text-[10px] font-bold transition text-center ${
                  user?.role === 'professor'
                    ? 'bg-amber-500 text-black'
                    : 'bg-zinc-900 text-zinc-300 hover:bg-zinc-800'
                }`}
              >
                Mestre Phillipe
              </button>
              <button
                type="button"
                onClick={() => {
                  login('aluno@artesuave.com', 'senha123');
                  setMobileOpen(false);
                }}
                className={`px-2 py-1.5 rounded-lg text-[10px] font-bold transition text-center ${
                  user?.role === 'student'
                    ? 'bg-zinc-200 text-black'
                    : 'bg-zinc-900 text-zinc-300 hover:bg-zinc-800'
                }`}
              >
                Aluno
              </button>
            </div>
          </div>

          <div className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
            Menu
          </div>

          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`
                  w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left text-[13px] font-medium transition-colors cursor-pointer
                  ${isActive 
                    ? 'bg-amber-500/15 text-amber-400 font-semibold border border-amber-500/30' 
                    : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 border border-transparent'}
                `}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-amber-400' : 'text-zinc-500'}`} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>
      </aside>
    </>
  );
}
