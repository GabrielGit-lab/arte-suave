import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import BeltBadge from './BeltBadge';
import AvatarUploadModal from './AvatarUploadModal';
import StudentProfileModal from './StudentProfileModal';
import { LogOut, ShieldAlert, Award, User, RefreshCw, Camera, Crosshair, Building2, ShieldCheck } from 'lucide-react';

export default function Navbar({ onMobileMenuToggle, onNavigate }) {
  const { user, logout, login, refreshUser } = useAuth();
  const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  const handleQuickSwitch = async (role) => {
    try {
      if (role === 'professor') {
        await login('professor@artesuave.com', 'senha123');
      } else {
        await login('aluno@artesuave.com', 'senha123');
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-800/80 bg-[#09090b]/95 backdrop-blur-md">
      <div className="flex items-center justify-between px-4 sm:px-6 h-16">
        {/* Left: Brand & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={onMobileMenuToggle}
            className="md:hidden p-2 text-zinc-400 hover:text-zinc-100 rounded-lg hover:bg-zinc-900 transition"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => onNavigate && onNavigate('dashboard')}
            className="flex items-center gap-2.5 cursor-pointer focus:outline-none group"
          >
            <div className="w-9 h-9 rounded-lg overflow-hidden border border-zinc-800 group-hover:border-amber-500/50 bg-[#09090b] shrink-0 kimono-float transition-colors">
              <img
                src="/kimono-realistic.jpg"
                alt="Arte Suave Kimono"
                className="w-full h-full object-cover select-none"
              />
            </div>
            <span className="font-black tracking-tight text-base sm:text-lg text-zinc-100 uppercase">
              Arte Suave
            </span>
          </button>
        </div>

        {/* Center: Quick Demo Account Switcher */}
        <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 bg-zinc-900/70 border border-zinc-800 rounded-full text-xs">
          <span className="text-zinc-500 font-medium flex items-center gap-1 pl-1">
            <RefreshCw className="w-3 h-3 text-zinc-400" />
            Teste:
          </span>
          <button
            onClick={() => handleQuickSwitch('professor')}
            className={`px-2.5 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
              user?.role === 'professor'
                ? 'bg-amber-500 text-black font-bold'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
            }`}
          >
            Mestre Phillipe (5º Grau)
          </button>
          <button
            onClick={() => handleQuickSwitch('student')}
            className={`px-2.5 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
              user?.role === 'student'
                ? 'bg-zinc-200 text-black font-bold'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
            }`}
          >
            Gabriel Rocha (Aluno)
          </button>
        </div>

        {/* Right: User Profile & Belt Badge */}
        {user && (
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setIsProfileModalOpen(true)}
              title="Ver meu perfil completo"
              className="flex items-center gap-2.5 text-right group cursor-pointer focus:outline-none p-1.5 rounded-xl hover:bg-zinc-900 transition"
            >
              <div className="hidden sm:flex flex-col items-end">
                <span className="text-xs font-bold text-zinc-100 group-hover:text-amber-400 transition truncate max-w-[160px]">
                  {user.name}
                </span>
                <div className="mt-0.5 flex items-center gap-1.5">
                  <BeltBadge belt={user.belt} degrees={user.degrees} size="sm" showLabel={true} />
                </div>
              </div>

              {/* Avatar Clickable */}
              <div className="relative shrink-0">
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-9 h-9 rounded-full object-cover ring-1 ring-zinc-700 group-hover:ring-amber-500/70 transition"
                  />
                ) : (
                  <div className="w-9 h-9 rounded-full bg-zinc-900 ring-1 ring-zinc-700 group-hover:ring-amber-500/70 flex items-center justify-center text-zinc-300 font-bold text-sm transition">
                    {user.name ? user.name[0].toUpperCase() : 'U'}
                  </div>
                )}
              </div>
            </button>

            <button
              onClick={logout}
              title="Sair da conta"
              className="p-2 rounded-lg text-zinc-400 hover:text-red-400 hover:bg-zinc-900 transition cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Avatar Modal */}
      {isAvatarModalOpen && (
        <AvatarUploadModal
          isOpen={isAvatarModalOpen}
          onClose={() => setIsAvatarModalOpen(false)}
        />
      )}

      {/* Full Profile & Curiosities Modal */}
      {isProfileModalOpen && user && (
        <StudentProfileModal
          isOpen={isProfileModalOpen}
          studentId={user.id}
          initialTab="curiosities"
          onClose={() => setIsProfileModalOpen(false)}
          onUpdated={refreshUser}
        />
      )}
    </header>
  );
}
