import React, { useState } from 'react';
import { Artisan, Category, QuoteRequest } from '../types';
import { CATEGORIES } from '../data';
import ArtisanCard from './ArtisanCard';
import {
  Search,
  Filter,
  Star,
  ShieldCheck,
  Zap,
  Hammer,
  Scissors,
  Palette,
  Wrench,
  Clock,
  DollarSign,
  Briefcase,
  AlertCircle,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import { motion } from 'motion/react';

interface CustomerDashboardProps {
  artisans: Artisan[];
  onViewArtisan: (id: string) => void;
  quotes: QuoteRequest[];
  onCompleteQuote: (quoteId: string) => void;
}

export default function CustomerDashboard({
  artisans,
  onViewArtisan,
  quotes,
  onCompleteQuote,
}: CustomerDashboardProps) {
  // Filters & State
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [minRating, setMinRating] = useState<number>(0);
  const [activeSegment, setActiveSegment] = useState<'find' | 'quotes'>('find');

  const getCategoryIcon = (categoryName: Category) => {
    switch (categoryName) {
      case 'Electrician':
        return <Zap className="w-4 h-4" />;
      case 'Carpenter':
        return <Hammer className="w-4 h-4" />;
      case 'Tailor':
        return <Scissors className="w-4 h-4" />;
      case 'Designer':
        return <Palette className="w-4 h-4" />;
      case 'Mechanic':
        return <Wrench className="w-4 h-4" />;
    }
  };

  // Filter Logic
  const filteredArtisans = artisans.filter((artisan) => {
    // 1. Category search
    if (selectedCategory !== 'All' && artisan.category !== selectedCategory) {
      return false;
    }
    // 2. Verified only check
    if (verifiedOnly && !artisan.verified) {
      return false;
    }
    // 3. Minimum rating check
    if (minRating > 0 && artisan.rating < minRating) {
      return false;
    }
    // 4. Name/Title/Location search query
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchesName = artisan.name.toLowerCase().includes(q);
      const matchesTitle = artisan.title.toLowerCase().includes(q);
      const matchesAbout = artisan.about.toLowerCase().includes(q);
      const matchesLocation = artisan.location.toLowerCase().includes(q);
      if (!matchesName && !matchesTitle && !matchesAbout && !matchesLocation) {
        return false;
      }
    }
    return true;
  });

  // Calculate stats for quotes
  const pendingQuotes = quotes.filter((q) => q.status === 'pending').length;
  const activeJobs = quotes.filter((q) => q.status === 'accepted').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Search Header Banner */}
      <div className="bg-indigo-900 rounded-3xl p-6 sm:p-10 text-white relative overflow-hidden shadow-xl mb-8">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-500/35 via-indigo-900/10 to-transparent pointer-events-none" />
        <div className="relative max-w-2xl">
          <span className="text-[10px] sm:text-xs font-bold text-indigo-200 tracking-widest uppercase bg-indigo-800/60 px-3 py-1 rounded-full">
            Direct Local Connection
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-3 text-white">
            Find the perfect local artisan for your home or project.
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm mt-3 leading-relaxed">
            Connect immediately with vetted electricians, custom carpenters, master tailors, boutique designers, and driveway mechanics. Review previous portfolios, request instant price quotes, and manage tasks locally.
          </p>

          {/* Inline Action Bar */}
          <div className="mt-6 flex flex-col sm:flex-row items-center gap-3">
            <div className="relative w-full">
              <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
              <input
                id="search-artisan-input"
                type="text"
                placeholder="Search artisans by name, title, skill details..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white text-slate-900 pl-10 pr-4 py-3 text-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            
            <button
              id="view-quotes-tab"
              onClick={() => setActiveSegment(activeSegment === 'find' ? 'quotes' : 'find')}
              className="w-full sm:w-auto px-5 py-3 whitespace-nowrap bg-indigo-600 hover:bg-indigo-700 font-bold text-xs text-white rounded-xl shadow-md transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>{activeSegment === 'find' ? `My Inquiries (${quotes.length})` : 'Search Artisans'}</span>
              {pendingQuotes > 0 && (
                <span className="bg-rose-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">
                  {pendingQuotes}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {activeSegment === 'find' ? (
        <React.Fragment>
          {/* Section: Category Filter Buttons */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-black text-slate-900 tracking-tight">Select Artisan Category</h3>
              {selectedCategory !== 'All' && (
                <button
                  id="reset-category-btn"
                  onClick={() => setSelectedCategory('All')}
                  className="text-xs font-bold text-indigo-600 hover:text-indigo-800"
                >
                  Clear filter
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
              {/* Reset/All filter option */}
              <button
                id="category-filter-All"
                onClick={() => setSelectedCategory('All')}
                className={`p-3 rounded-2xl border text-left transition-all ${
                  selectedCategory === 'All'
                    ? 'border-indigo-600 bg-indigo-50/70 text-indigo-950 shadow-xs ring-1 ring-indigo-600'
                    : 'border-slate-100 bg-white hover:bg-slate-50 text-slate-700'
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <div className={`p-1.5 rounded-lg ${selectedCategory === 'All' ? 'bg-indigo-650 text-white' : 'bg-slate-50 text-slate-500'}`}>
                    <Filter className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-bold">All artisans</span>
                </div>
              </button>

              {CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat.name;
                return (
                  <button
                    key={cat.name}
                    id={`category-filter-${cat.name}`}
                    onClick={() => setSelectedCategory(cat.name)}
                    className={`p-3 rounded-2xl border text-left transition-all ${
                      isActive
                        ? 'border-indigo-600 bg-indigo-50/70 text-indigo-950 shadow-xs ring-1 ring-indigo-600'
                        : 'border-slate-100 bg-white hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <div className={`p-1.5 rounded-lg ${isActive ? 'bg-indigo-600 text-white' : 'bg-indigo-50/45 text-indigo-600'}`}>
                        {getCategoryIcon(cat.name)}
                      </div>
                      <span className="text-xs font-bold">{cat.name}s</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section Detail: Main Layout Find & Refined filters */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar: Left Narrow filter panel */}
            <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-xs space-y-5 h-fit">
              <h4 className="text-sm font-bold text-slate-900 border-b border-slate-50 pb-2.5">
                Refined Filter Criteria
              </h4>

              {/* Verified Switch checkbox */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700 flex items-center space-x-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Verified Vetted Only</span>
                </span>
                <input
                  id="verified-only-checkbox"
                  type="checkbox"
                  checked={verifiedOnly}
                  onChange={(e) => setVerifiedOnly(e.target.checked)}
                  className="w-4.5 h-4.5 text-indigo-600 border-slate-300 rounded-sm focus:ring-indigo-500"
                />
              </div>

              {/* Minimum star ratings */}
              <div className="space-y-2">
                <span className="block text-xs font-bold text-slate-600">Minimum Rating</span>
                <div className="flex items-center space-x-1.5">
                  {[0, 4, 4.5, 4.8].map((score) => (
                    <button
                      key={score}
                      onClick={() => setMinRating(score)}
                      className={`px-2.5 py-1 text-[10px] rounded-lg font-bold border ${
                        minRating === score
                          ? 'bg-amber-100/70 border-amber-300 text-amber-800'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {score === 0 ? 'All' : `${score}+ ★`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Reset button option */}
              <button
                id="reset-all-filters-btn"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                  setVerifiedOnly(false);
                  setMinRating(0);
                }}
                className="w-full py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200/50 rounded-xl text-center text-xs font-bold text-slate-700 cursor-pointer transition-colors"
              >
                Reset All Filters
              </button>
            </div>

            {/* Main Content Pane: Matched artisans listing */}
            <div className="lg:col-span-3">
              <div className="flex justify-between items-center mb-5">
                <h3 className="text-base font-bold text-slate-900 tracking-tight">
                  Available Matches ({filteredArtisans.length})
                </h3>
                {selectedCategory !== 'All' && (
                  <span className="text-xs text-slate-500 font-medium">
                    Showing for <strong>{selectedCategory}s</strong>
                  </span>
                )}
              </div>

              {filteredArtisans.length === 0 ? (
                <div className="bg-white border-2 border-dashed border-slate-200/80 p-12 rounded-3xl text-center">
                  <div className="w-12 h-12 bg-slate-50 flex items-center justify-center rounded-full mx-auto mb-3">
                    <Search className="w-5 h-5 text-slate-400" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-800">No active artisans match your criteria</h4>
                  <p className="text-xs text-slate-400 mt-1.5 max-w-sm mx-auto">
                    Try broadening your spelling, resetting filters, or unticking the "Verified" checkbox.
                  </p>
                  <button
                    id="find-reset-filter-link"
                    onClick={() => {
                      setSelectedCategory('All');
                      setSearchQuery('');
                      setVerifiedOnly(false);
                      setMinRating(0);
                    }}
                    className="mt-4 inline-block text-xs text-indigo-600 font-bold underline"
                  >
                    Reset and view all profiles
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredArtisans.map((artisan) => (
                    <ArtisanCard
                      key={artisan.id}
                      artisan={artisan}
                      onViewDetails={onViewArtisan}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </React.Fragment>
      ) : (
        // Render My Inquiries track list
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-slate-900">Track and Manage Work Orders</h3>
              <p className="text-xs text-slate-500 mt-1">Estimates and quotes sent to your selected artisans</p>
            </div>
            <button
              id="back-to-explore-btn"
              onClick={() => setActiveSegment('find')}
              className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-800 px-3 py-1.5 rounded-lg font-bold"
            >
              Explore Artisans
            </button>
          </div>

          {quotes.length === 0 ? (
            <div className="bg-white border-2 border-dashed border-slate-200 p-12 rounded-3xl text-center">
              <Briefcase className="w-10 h-10 text-slate-350 mx-auto mb-3" />
              <h4 className="text-sm font-bold text-slate-800">You have no submitted quote requests</h4>
              <p className="text-xs text-slate-400 mt-1">
                Browse through registered artisans, choose required options, and request estimates.
              </p>
              <button
                id="empty-quotes-browse-btn"
                onClick={() => setActiveSegment('find')}
                className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold"
              >
                Find an Artisan Now
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {quotes.map((q) => (
                <div
                  key={q.id}
                  id={`quote-track-card-${q.id}`}
                  className="bg-white border border-slate-100 rounded-2xl p-5 shadow-xs hover:border-slate-200 transition-all"
                >
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-indigo-600 font-extrabold bg-indigo-50/50 px-2.5 py-1 rounded-lg">
                          {q.serviceName}
                        </span>
                        <span className="text-xs text-slate-400 font-medium">•</span>
                        <span className="text-xs font-bold text-slate-800">Artisan: {q.artisanName}</span>
                      </div>

                      <h4 className="text-sm font-bold text-slate-900 leading-tight">Project Details</h4>
                      <p className="text-xs text-slate-600 leading-normal max-w-2xl bg-slate-50/40 p-3 rounded-lg border border-slate-100">
                        {q.details}
                      </p>

                      <div className="flex flex-wrap gap-4 text-xs text-slate-500 pt-1">
                        <div>
                          Requested: <strong className="text-slate-800">{q.createdAt}</strong>
                        </div>
                        <div>
                          Date Preferred: <strong className="text-slate-800">{q.preferredDate}</strong>
                        </div>
                        <div>
                          Customer Budget Offer: <strong className="text-slate-800">{q.budget}</strong>
                        </div>
                      </div>
                    </div>

                    {/* Right column status actions */}
                    <div className="sm:text-right flex flex-col items-start sm:items-end gap-2.5 min-w-[140px]">
                      {/* Status Tag */}
                      {q.status === 'pending' && (
                        <span className="inline-flex items-center space-x-1.5 px-3 py-1 bg-amber-50 border border-amber-200 rounded-full text-[10px] font-bold text-amber-700">
                          <Clock className="w-3.5 h-3.5" />
                          <span>Pending Response</span>
                        </span>
                      )}
                      
                      {q.status === 'accepted' && (
                        <span className="inline-flex items-center space-x-1.5 px-3 py-1 bg-emerald-50 border border-emerald-200 rounded-full text-[10px] font-bold text-emerald-700">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Estimate Accepted</span>
                        </span>
                      )}

                      {q.status === 'declined' && (
                        <span className="inline-flex items-center space-x-1.5 px-3 py-1 bg-rose-50 border border-rose-200 rounded-full text-[10px] font-bold text-rose-700">
                          <XCircle className="w-3.5 h-3.5" />
                          <span>Declined / Unavailable</span>
                        </span>
                      )}

                      {q.status === 'completed' && (
                        <span className="inline-flex items-center space-x-1.5 px-3 py-1 bg-indigo-50 border border-indigo-200 rounded-full text-[10px] font-bold text-indigo-700">
                          <CheckCircle2 className="w-3.5 h-3.5 fill-indigo-100" />
                          <span>Completed Work</span>
                        </span>
                      )}

                      {/* Artisan Responses/Note */}
                      {q.artisanNote && (
                        <div className="text-left bg-emerald-50/50 border border-emerald-100/40 p-3 rounded-xl max-w-xs mt-1">
                          <span className="text-[9px] uppercase tracking-wider text-emerald-800 font-bold block">Artisan Note:</span>
                          <p className="text-xs text-slate-800 leading-normal mt-0.5 font-medium">{q.artisanNote}</p>
                        </div>
                      )}

                      {/* Action buttons if Accepted */}
                      {q.status === 'accepted' && (
                        <button
                          id={`complete-job-btn-${q.id}`}
                          onClick={() => onCompleteQuote(q.id)}
                          className="mt-2.5 w-full py-1.5 px-3 bg-indigo-600 hover:bg-indigo-700 font-bold text-[10px] text-white rounded-lg transition-colors cursor-pointer"
                        >
                          Mark Job Completed
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
