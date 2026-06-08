import React from 'react';
import { Artisan } from '../types';
import { Star, MapPin, ShieldCheck, Zap, Hammer, Scissors, Palette, Wrench, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

interface ArtisanCardProps {
  key?: string;
  artisan: Artisan;
  onViewDetails: (id: string) => void;
}

export default function ArtisanCard({ artisan, onViewDetails }: ArtisanCardProps) {
  // Map categories to dynamic Lucide icons
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Electrician':
        return <Zap className="w-4 h-4 text-amber-500" />;
      case 'Carpenter':
        return <Hammer className="w-4 h-4 text-orange-600" />;
      case 'Tailor':
        return <Scissors className="w-4 h-4 text-rose-500" />;
      case 'Designer':
        return <Palette className="w-4 h-4 text-purple-600" />;
      case 'Mechanic':
        return <Wrench className="w-4 h-4 text-blue-500" />;
      default:
        return <Hammer className="w-4 h-4 text-indigo-500" />;
    }
  };

  return (
    <motion.div
      id={`artisan-card-${artisan.id}`}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="bg-white border border-slate-100 rounded-2xl p-5 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between"
    >
      <div>
        {/* Profile Info Header */}
        <div className="flex items-start justify-between">
          <div className="relative">
            <img
              src={artisan.avatar}
              alt={artisan.name}
              className="w-16 h-16 rounded-2xl object-cover border border-slate-100"
              referrerPolicy="no-referrer"
            />
            {artisan.verified && (
              <span className="absolute -bottom-1.5 -right-1.5 bg-emerald-100 text-emerald-700 p-1 rounded-full border border-white shadow-xs" title="Verified Artisan">
                <ShieldCheck className="w-4 h-4" />
              </span>
            )}
          </div>
          
          {/* Category Tag */}
          <span className="inline-flex items-center space-x-1 px-3 py-1 bg-slate-50 border border-slate-100 rounded-full text-xs font-semibold text-slate-700">
            {getCategoryIcon(artisan.category)}
            <span>{artisan.category}</span>
          </span>
        </div>

        {/* Title and Name */}
        <div className="mt-4">
          <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
            {artisan.name}
          </h3>
          <p className="text-xs font-medium text-indigo-600 mt-0.5">{artisan.title}</p>
        </div>

        {/* Ratings & Quick Specifications */}
        <div className="flex items-center space-x-3 mt-3 text-slate-500 text-sm">
          <div className="flex items-center space-x-1 text-slate-900 font-semibold">
            <Star className="w-4 h-4 fill-amber-400 stroke-amber-400" />
            <span>{artisan.rating.toFixed(1)}</span>
            <span className="text-xs text-slate-400 font-normal">({artisan.reviewCount})</span>
          </div>
          <span className="text-slate-200">•</span>
          <span className="text-xs font-medium bg-slate-50 px-2 py-0.5 rounded-md text-slate-600">
            {artisan.experience}
          </span>
        </div>

        {/* Short bio preview */}
        <p className="text-slate-600 text-xs leading-relaxed mt-3 line-clamp-2">
          {artisan.about}
        </p>

        {/* Details list */}
        <div className="mt-4 pt-4 border-t border-slate-50 space-y-2">
          <div className="flex items-center text-xs text-slate-500 space-x-2">
            <MapPin className="w-3.5 h-3.5 text-slate-400" />
            <span>{artisan.location}</span>
          </div>
        </div>
      </div>

      {/* Footer Details / CTA */}
      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
        <div>
          <span className="block text-[10px] text-slate-400 font-medium uppercase tracking-wider">Starting price</span>
          <span className="text-sm font-bold text-slate-900">{artisan.startingPrice}</span>
        </div>

        <button
          id={`view-profile-btn-${artisan.id}`}
          onClick={() => onViewDetails(artisan.id)}
          className="flex items-center space-x-1 px-4 py-2 bg-slate-50 hover:bg-indigo-50 border border-slate-100 hover:border-indigo-100 rounded-xl text-xs font-bold text-slate-800 hover:text-indigo-600 transition-all cursor-pointer"
        >
          <span>View Profile</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </motion.div>
  );
}
