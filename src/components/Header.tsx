import React from 'react';
import { Hammer, User, Briefcase, Sparkles } from 'lucide-react';

interface HeaderProps {
  currentRole: 'customer' | 'artisan';
  onChangeRole: (role: 'customer' | 'artisan') => void;
  artisanProfiles: { id: string; name: string }[];
  selectedArtisanId: string;
  onSelectArtisanId: (id: string) => void;
  customerName: string;
}

export default function Header({
  currentRole,
  onChangeRole,
  artisanProfiles,
  selectedArtisanId,
  onSelectArtisanId,
  customerName,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Brand Identity */}
        <div className="flex items-center space-x-3 cursor-pointer">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-sm shadow-indigo-600/20">
            <Hammer className="w-5 h-5 stroke-[2.25]" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 leading-none">
              Artisan<span className="text-indigo-600">Sync</span>
            </h1>
            <p className="text-xs text-slate-500 font-medium tracking-wide mt-0.5">
              LOCAL SERVICE BLUEPRINTS
            </p>
          </div>
        </div>

        {/* Role Switcher & Artisan Selector */}
        <div className="flex items-center space-x-4">
          <div className="bg-slate-100 p-0.5 rounded-xl flex items-center">
            {/* Customer Switch */}
            <button
              id="switch-customer-btn"
              onClick={() => onChangeRole('customer')}
              className={`flex items-center space-x-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-all duration-200 ${
                currentRole === 'customer'
                  ? 'bg-white text-indigo-600 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>Customer view</span>
            </button>

            {/* Artisan Switch */}
            <button
              id="switch-artisan-btn"
              onClick={() => onChangeRole('artisan')}
              className={`flex items-center space-x-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-all duration-200 ${
                currentRole === 'artisan'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Artisan Portal</span>
            </button>
          </div>

          {/* Quick Mock User Status Indicator */}
          {currentRole === 'customer' ? (
            <div className="hidden sm:flex items-center space-x-2 text-xs text-slate-600 font-medium border-l border-slate-200 pl-4 py-1.5">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              <span>Client: <strong>{customerName}</strong></span>
            </div>
          ) : (
            <div className="flex items-center space-x-2 text-xs text-slate-600 font-medium border-l border-slate-200 pl-4">
              <span className="hidden md:inline text-slate-400">Managing Profile:</span>
              <select
                id="artisan-profile-select"
                value={selectedArtisanId}
                onChange={(e) => onSelectArtisanId(e.target.value)}
                className="bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-semibold text-slate-800 text-xs"
              >
                {artisanProfiles.map((art) => (
                  <option key={art.id} value={art.id}>
                    {art.name}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
