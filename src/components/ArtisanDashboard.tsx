import React, { useState } from 'react';
import { Artisan, QuoteRequest, Service, PortfolioItem } from '../types';
import {
  Inbox,
  Clock,
  DollarSign,
  TrendingUp,
  MapPin,
  CheckCircle,
  XCircle,
  PlusCircle,
  Scissors,
  Save,
  Trash2,
  Lock,
  Plus,
  Send,
  Sparkles,
  Award
} from 'lucide-react';
import { motion } from 'motion/react';

interface ArtisanDashboardProps {
  artisan: Artisan;
  artisanQuotes: QuoteRequest[];
  onUpdateArtisan: (updatedArtisan: Artisan) => void;
  onRespondQuote: (quoteId: string, status: 'accepted' | 'declined' | 'completed', note?: string) => void;
}

export default function ArtisanDashboard({
  artisan,
  artisanQuotes,
  onUpdateArtisan,
  onRespondQuote,
}: ArtisanDashboardProps) {
  // Navigation tabs for the Dashboard
  const [dbTab, setDbTab] = useState<'inbox' | 'services' | 'edit-profile'>('inbox');

  // New service input form states
  const [newServiceName, setNewServiceName] = useState('');
  const [newServicePrice, setNewServicePrice] = useState('');
  const [newServiceDesc, setNewServiceDesc] = useState('');

  // New portfolio item form states
  const [newPortTitle, setNewPortTitle] = useState('');
  const [newPortDesc, setNewPortDesc] = useState('');
  const [newPortImg, setNewPortImg] = useState('https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=500&auto=format&fit=crop&q=60');

  // Response inputs
  const [responseQuoteId, setResponseQuoteId] = useState<string | null>(null);
  const [responseNote, setResponseNote] = useState('');

  // Profile forms
  const [fieldTitle, setFieldTitle] = useState(artisan.title);
  const [fieldLocation, setFieldLocation] = useState(artisan.location);
  const [fieldStartingPrice, setFieldStartingPrice] = useState(artisan.startingPrice);
  const [fieldExperience, setFieldExperience] = useState(artisan.experience);
  const [fieldAbout, setFieldAbout] = useState(artisan.about);
  const [fieldEmail, setFieldEmail] = useState(artisan.email);
  const [fieldPhone, setFieldPhone] = useState(artisan.phone);

  const [message, setMessage] = useState('');

  // Handlers
  const handleAddNewService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newServiceName.trim() || !newServicePrice.trim() || !newServiceDesc.trim()) return;

    const newService: Service = {
      id: `srv-added-${Date.now()}`,
      name: newServiceName,
      price: newServicePrice,
      description: newServiceDesc,
    };

    const updatedArtisan: Artisan = {
      ...artisan,
      services: [...artisan.services, newService],
    };

    onUpdateArtisan(updatedArtisan);
    setNewServiceName('');
    setNewServicePrice('');
    setNewServiceDesc('');
    
    setMessage('Service successfully added to your catalog!');
    setTimeout(() => setMessage(''), 3000);
  };

  const handleDeleteService = (serviceId: string) => {
    const updatedArtisan: Artisan = {
      ...artisan,
      services: artisan.services.filter((s) => s.id !== serviceId),
    };
    onUpdateArtisan(updatedArtisan);
  };

  const handleAddNewPortfolio = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPortTitle.trim() || !newPortDesc.trim()) return;

    const newItem: PortfolioItem = {
      id: `port-added-${Date.now()}`,
      title: newPortTitle,
      description: newPortDesc,
      imageUrl: newPortImg,
    };

    const updatedArtisan: Artisan = {
      ...artisan,
      portfolio: [...artisan.portfolio, newItem],
    };

    onUpdateArtisan(updatedArtisan);
    setNewPortTitle('');
    setNewPortDesc('');
    setNewPortImg('https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=500&auto=format&fit=crop&q=60');

    setMessage('Portfolio showcase item uploaded!');
    setTimeout(() => setMessage(''), 3000);
  };

  const handleBase64Upload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewPortImg(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedArtisan: Artisan = {
      ...artisan,
      title: fieldTitle,
      location: fieldLocation,
      startingPrice: fieldStartingPrice,
      experience: fieldExperience,
      about: fieldAbout,
      email: fieldEmail,
      phone: fieldPhone,
    };

    onUpdateArtisan(updatedArtisan);
    setMessage('Your business settings have been successfully updated!');
    setTimeout(() => setMessage(''), 3500);
  };

  const submitResponse = (quoteId: string, status: 'accepted' | 'declined') => {
    onRespondQuote(quoteId, status, responseNote);
    setResponseQuoteId(null);
    setResponseNote('');
  };

  // Metrics calculating
  const pendingInquiries = artisanQuotes.filter((q) => q.status === 'pending');
  const acceptedInquiries = artisanQuotes.filter((q) => q.status === 'accepted');
  const completedInquiries = artisanQuotes.filter((q) => q.status === 'completed');

  // Estimate total earnings (approximate $ value inside completed and accepted quotes)
  const totalRevenue = completedInquiries.reduce((acc, q) => {
    const val = Number(q.budget.replace(/[^0-9]/g, '')) || 100;
    return acc + val;
  }, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Alert Banner */}
      {message && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold rounded-2xl mb-6 shadow-sm">
          {message}
        </div>
      )}

      {/* Dashboard Executive Panel Header */}
      <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 text-white mb-8 border border-slate-800 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-505/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
          <div className="flex items-center space-x-4">
            <img
              src={artisan.avatar}
              alt={artisan.name}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-indigo-500 shadow-sm"
              referrerPolicy="no-referrer"
            />
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-[10px] bg-indigo-600/70 border border-indigo-500 text-white px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
                  {artisan.category} Profile
                </span>
                {artisan.verified && (
                  <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2.5 py-1.5 rounded-full font-bold flex items-center space-x-1">
                    <span>Verified</span>
                    <CheckCircle className="w-3 h-3 text-emerald-400" />
                  </span>
                )}
              </div>
              <h2 className="text-2xl font-black mt-1.5">{artisan.name}</h2>
              <p className="text-xs text-slate-400 font-medium">Business Admin Room</p>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full sm:w-auto">
            <div className="bg-slate-800/80 border border-slate-700/50 p-3.5 rounded-2xl text-center">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Inquiries</span>
              <span className="text-lg font-black mt-1 block">{artisanQuotes.length}</span>
            </div>
            <div className="bg-slate-800/80 border border-slate-700/50 p-3.5 rounded-2xl text-center">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Completed</span>
              <span className="text-lg font-black text-indigo-400 mt-1 block">{completedInquiries.length}</span>
            </div>
            <div className="bg-slate-800/80 border border-slate-700/50 p-3.5 rounded-2xl text-center col-span-2 md:col-span-1">
              <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-widest block flex items-center justify-center space-x-1">
                <TrendingUp className="w-3 h-3" />
                <span>Earnings Est</span>
              </span>
              <span className="text-lg font-black text-emerald-400 mt-1 block">${totalRevenue}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Primary Panels Switcher Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Navigation Column */}
        <div className="bg-white border border-slate-100 p-5 rounded-3xl shadow-xs space-y-2 h-fit">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-3 pb-2 border-b border-slate-50">
            Control Room
          </h3>

          <button
            id="dash-tab-inbox"
            onClick={() => setDbTab('inbox')}
            className={`w-full text-left px-3.5 py-3 rounded-xl text-xs font-bold flex items-center justify-between transition-all cursor-pointer ${
              dbTab === 'inbox'
                ? 'bg-indigo-650 text-white shadow-xs font-extrabold'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <div className="flex items-center space-x-2">
              <Inbox className="w-4 h-4" />
              <span>Job Inquiries Inbox</span>
            </div>
            {pendingInquiries.length > 0 && (
              <span className={`text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold ${
                dbTab === 'inbox' ? 'bg-white text-indigo-600' : 'bg-rose-500 text-white'
              }`}>
                {pendingInquiries.length}
              </span>
            )}
          </button>

          <button
            id="dash-tab-services"
            onClick={() => setDbTab('services')}
            className={`w-full text-left px-3.5 py-3 rounded-xl text-xs font-bold flex items-center space-x-2 transition-all cursor-pointer ${
              dbTab === 'services'
                ? 'bg-indigo-650 text-white shadow-xs font-extrabold'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Scissors className="w-4 h-4" />
            <span>Manage Catalog Services</span>
          </button>

          <button
            id="dash-tab-profile"
            onClick={() => setDbTab('edit-profile')}
            className={`w-full text-left px-3.5 py-3 rounded-xl text-xs font-bold flex items-center space-x-2 transition-all cursor-pointer ${
              dbTab === 'edit-profile'
                ? 'bg-indigo-650 text-white shadow-xs font-extrabold'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Save className="w-4 h-4" />
            <span>Update Business Profile</span>
          </button>
        </div>

        {/* Content Console Detail panel */}
        <div className="lg:col-span-3">
          {/* TAB: INBOX */}
          {dbTab === 'inbox' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="text-lg font-bold text-slate-900">Job Inquiries Inbox ({artisanQuotes.length})</h3>
                <p className="text-xs text-slate-500">Respond to estimates and client requests</p>
              </div>

              {artisanQuotes.length === 0 ? (
                <div className="bg-white border-2 border-dashed border-slate-200 p-12 rounded-3xl text-center">
                  <Inbox className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <h4 className="text-sm font-bold text-slate-800">Your Inbox is quiet right now</h4>
                  <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                    When customers view your marketplace entry and request quotes, they will populate here instantly. Ensure your business details represent your expertise.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {artisanQuotes.map((q) => (
                    <div
                      key={q.id}
                      id={`quote-received-card-${q.id}`}
                      className={`bg-white border rounded-2xl p-5 shadow-xs transition-colors ${
                        q.status === 'pending' ? 'border-amber-100 bg-amber-50/10' : 'border-slate-100'
                      }`}
                    >
                      <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                        <div className="space-y-1.5 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-lg">
                              {q.serviceName}
                            </span>
                            <span className="text-[10px] text-slate-500">
                              submitted on {q.createdAt}
                            </span>
                          </div>

                          <h4 className="text-sm font-extrabold text-slate-900 mt-1">
                            Client: {q.customerName}
                          </h4>
                          <span className="text-xs text-slate-500 block">Email: {q.customerEmail}</span>

                          {/* Details text area */}
                          <div className="bg-slate-50 p-3 rounded-xl border border-slate-100/80 mt-2 text-xs text-slate-700 max-w-3xl leading-relaxed">
                            {q.details}
                          </div>

                          <div className="flex flex-wrap gap-4 text-xs font-medium text-slate-600 mt-1.5">
                            <div>
                              Preferred Date: <strong className="text-slate-800">{q.preferredDate}</strong>
                            </div>
                            <div>
                              Client Budget Offer: <strong className="text-slate-800">{q.budget}</strong>
                            </div>
                          </div>
                        </div>

                        {/* Status Check & Action Responses */}
                        <div className="md:text-right flex flex-col items-start md:items-end gap-2.5 min-w-[170px]">
                          {/* Display Status tag */}
                          {q.status === 'pending' && (
                            <span className="inline-flex items-center space-x-1 px-2 py-0.5 bg-amber-50 rounded text-[10px] font-bold text-amber-700 border border-amber-200">
                              PENDING ANSWER
                            </span>
                          )}
                          {q.status === 'accepted' && (
                            <span className="inline-flex items-center space-x-1 px-2 py-0.5 bg-emerald-50 rounded text-[10px] font-bold text-emerald-700 border border-emerald-200">
                              ESTIMATE SENT
                            </span>
                          )}
                          {q.status === 'declined' && (
                            <span className="inline-flex items-center space-x-1 px-2 py-0.5 bg-rose-50 rounded text-[10px] font-bold text-rose-700 border border-rose-200">
                              DECLINED
                            </span>
                          )}
                          {q.status === 'completed' && (
                            <span className="inline-flex items-center space-x-1 px-2 py-0.5 bg-indigo-50 rounded text-[10px] font-bold text-indigo-700 border border-indigo-200">
                              COMPLETED
                            </span>
                          )}

                          {q.artisanNote && (
                            <div className="text-left bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs w-full">
                              <span className="font-bold text-slate-700 block">Your respond notes:</span>
                              <p className="text-slate-600 mt-1 italic">"{q.artisanNote}"</p>
                            </div>
                          )}

                          {/* Pending trigger controls */}
                          {q.status === 'pending' && responseQuoteId !== q.id && (
                            <div className="flex items-center space-x-2 w-full md:justify-end">
                              <button
                                id={`artisan-accept-btn-${q.id}`}
                                onClick={() => setResponseQuoteId(q.id)}
                                className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-colors cursor-pointer"
                              >
                                Accept & Proposal
                              </button>
                              <button
                                id={`artisan-decline-btn-${q.id}`}
                                onClick={() => onRespondQuote(q.id, 'declined', 'Declined due to scheduling conflicts.')}
                                className="px-3.5 py-1.5 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-bold transition-colors cursor-pointer"
                              >
                                Decline
                              </button>
                            </div>
                          )}

                          {/* Submitting formal Accepted Note Counter Offer */}
                          {responseQuoteId === q.id && (
                            <div className="w-full text-left bg-slate-50 p-3 rounded-xl border border-slate-200 mt-2 space-y-2.5">
                              <label className="block text-[10px] font-bold text-slate-700 uppercase">
                                Write an estimate proposal note:
                              </label>
                              <textarea
                                id="artisan-response-textarea"
                                value={responseNote}
                                onChange={(e) => setResponseNote(e.target.value)}
                                placeholder="e.g. I can configure this on Friday. The panel parts cost is estimate $50. Let's arrange."
                                className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                                rows={2}
                                required
                              />
                              <div className="flex items-center space-x-2">
                                <button
                                  id="submit-proposal-btn"
                                  onClick={() => submitResponse(q.id, 'accepted')}
                                  className="px-3 py-1 bg-indigo-600 text-white rounded text-[10px] font-bold transition-colors"
                                >
                                  Send Proposal
                                </button>
                                <button
                                  id="cancel-proposal-btn"
                                  onClick={() => setResponseQuoteId(null)}
                                  className="px-2 py-1 text-slate-500 rounded text-[10px] hover:bg-slate-100"
                                >
                                  Cancel
                                </button>
                              </div>
                            </div>
                          )}

                          {/* Marked Finished triggers */}
                          {q.status === 'accepted' && (
                            <button
                              id={`artisan-complete-btn-${q.id}`}
                              onClick={() => onRespondQuote(q.id, 'completed', 'Work successfully marked as finished by the artisan.')}
                              className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
                            >
                              Mark Work Finished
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

          {/* TAB: SERVICES */}
          {dbTab === 'services' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="text-lg font-bold text-slate-900">Manage Catalog Services Offered</h3>
                <p className="text-xs text-slate-500">Keep pricing transparent for direct clients</p>
              </div>

              {/* Add service form */}
              <form onSubmit={handleAddNewService} className="bg-white border border-slate-100 p-5 rounded-2xl shadow-xs space-y-4">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center space-x-1">
                  <PlusCircle className="w-4 h-4 text-indigo-500" />
                  <span>Draft a New Service Entry</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Service Task Title</label>
                    <input
                      id="new-service-name"
                      type="text"
                      placeholder="e.g. Electrical Vehicle (EV) Stage 2 Setup"
                      value={newServiceName}
                      onChange={(e) => setNewServiceName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Estimated Pricing Level</label>
                    <input
                      id="new-service-price"
                      type="text"
                      placeholder="e.g. $450 flat fee"
                      value={newServicePrice}
                      onChange={(e) => setNewServicePrice(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Brief Description</label>
                  <input
                    id="new-service-desc"
                    type="text"
                    placeholder="Provide overview of what materials are enclosed, timeframe, or details."
                    value={newServiceDesc}
                    onChange={(e) => setNewServiceDesc(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none"
                    required
                  />
                </div>

                <button
                  id="add-service-catalog-btn"
                  type="submit"
                  className="px-4 py-2 bg-slate-900 text-white font-bold text-xs rounded-xl cursor-pointer hover:bg-slate-800 transition-colors"
                >
                  Publish Service to Public List
                </button>
              </form>

              {/* Listed Catalog */}
              <div className="space-y-3 pt-6 border-t border-slate-100">
                <h4 className="text-sm font-bold text-slate-900">Active Services List</h4>
                {artisan.services.map((srv) => (
                  <div
                    key={srv.id}
                    className="p-4 border border-slate-100 bg-white rounded-xl flex items-center justify-between gap-4"
                  >
                    <div>
                      <h5 className="text-xs font-bold text-slate-900">{srv.name}</h5>
                      <span className="text-[10px] text-slate-500 block mt-0.5">{srv.description}</span>
                    </div>

                    <div className="flex items-center space-x-3 text-right">
                      <span className="text-xs px-2.5 py-1 bg-indigo-50 border border-indigo-100 rounded-lg font-bold text-indigo-700">
                        {srv.price}
                      </span>
                      <button
                        id={`delete-service-${srv.id}`}
                        onClick={() => handleDeleteService(srv.id)}
                        className="text-slate-400 hover:text-rose-600 p-1.5 rounded-lg transition-colors cursor-pointer"
                        title="Delete Service"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: EDIT PROFILE */}
          {dbTab === 'edit-profile' && (
            <div className="space-y-8">
              <form onSubmit={handleSaveProfile} className="space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <h3 className="text-lg font-bold text-slate-900 font-display">Update Business Settings</h3>
                  <button
                    id="save-profile-bottom-btn"
                    type="submit"
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl flex items-center space-x-1 shadow-sm cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save profile updates</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Business Slogan / Professional Title</label>
                    <input
                      id="profile-field-title"
                      type="text"
                      value={fieldTitle}
                      onChange={(e) => setFieldTitle(e.target.value)}
                      className="w-full bg-white border border-slate-250 p-2.5 rounded-xl text-xs text-slate-905"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Starting Wage Pricing Display</label>
                    <input
                      id="profile-field-price"
                      type="text"
                      value={fieldStartingPrice}
                      onChange={(e) => setFieldStartingPrice(e.target.value)}
                      className="w-full bg-white border border-slate-250 p-2.5 rounded-xl text-xs text-slate-905"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Experience Years Summary</label>
                    <input
                      id="profile-field-experience"
                      type="text"
                      value={fieldExperience}
                      onChange={(e) => setFieldExperience(e.target.value)}
                      className="w-full bg-white border border-slate-250 p-2.5 rounded-xl text-xs text-slate-905"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Operating Boundaries / City Area</label>
                    <input
                      id="profile-field-location"
                      type="text"
                      value={fieldLocation}
                      onChange={(e) => setFieldLocation(e.target.value)}
                      className="w-full bg-white border border-slate-250 p-2.5 rounded-xl text-xs text-slate-905"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Business Admin Email address</label>
                    <input
                      id="profile-field-email"
                      type="email"
                      value={fieldEmail}
                      onChange={(e) => setFieldEmail(e.target.value)}
                      className="w-full bg-white border border-slate-250 p-2.5 rounded-xl text-xs text-slate-905"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Public Direct Dial Phone</label>
                    <input
                      id="profile-field-phone"
                      type="text"
                      value={fieldPhone}
                      onChange={(e) => setFieldPhone(e.target.value)}
                      className="w-full bg-white border border-slate-250 p-2.5 rounded-xl text-xs text-slate-905"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Detailed About / Portfolio Statement</label>
                  <textarea
                    id="profile-field-about"
                    value={fieldAbout}
                    onChange={(e) => setFieldAbout(e.target.value)}
                    rows={4}
                    className="w-full bg-white border border-slate-250 p-2.5 rounded-xl text-xs text-slate-905 resize-none"
                    required
                  />
                </div>
              </form>

              {/* Upload dynamic portfolio works */}
              <div className="pt-6 border-t border-slate-100">
                <h4 className="text-sm font-bold text-slate-900 mb-3 block">Upload a Portfolio Work</h4>
                
                <form onSubmit={handleAddNewPortfolio} className="bg-slate-50 border border-slate-100 p-5 rounded-2xl gap-4 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Finished Work Title</label>
                      <input
                        id="new-portfolio-title"
                        type="text"
                        placeholder="e.g. Master Bedroom Ceiling Uplights"
                        value={newPortTitle}
                        onChange={(e) => setNewPortTitle(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Completed Picture Upload (Browse File)</label>
                      <input
                        id="new-portfolio-upload"
                        type="file"
                        accept="image/*"
                        onChange={handleBase64Upload}
                        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-1.5 text-xs text-slate-900 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Underlining details / Project description</label>
                    <input
                      id="new-portfolio-desc"
                      type="text"
                      placeholder="e.g. Recessed premium 12W warm LEDs coupled with standard Zigbee control bridges."
                      value={newPortDesc}
                      onChange={(e) => setNewPortDesc(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none"
                      required
                    />
                  </div>

                  {newPortImg && (
                    <div className="flex items-center space-x-3.5 bg-white p-3 rounded-xl border border-slate-100">
                      <img src={newPortImg} alt="Preview" className="w-16 h-12 rounded object-cover shadow-xs border" referrerPolicy="no-referrer" />
                      <span className="text-[10px] text-slate-400">Selected image preview representation (Base64 ready)</span>
                    </div>
                  )}

                  <button
                    id="add-portfolio-btn"
                    type="submit"
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl cursor-pointer"
                  >
                    Add Portfolio Card
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
