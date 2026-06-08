import React, { useState } from 'react';
import { Artisan, Review } from '../types';
import {
  ArrowLeft,
  MapPin,
  Star,
  ShieldCheck,
  Mail,
  Phone,
  Briefcase,
  Layers,
  Image as ImageIcon,
  MessageSquare,
  DollarSign,
  Plus
} from 'lucide-react';
import { motion } from 'motion/react';

interface ArtisanDetailProps {
  artisan: Artisan;
  onBack: () => void;
  onRequestQuote: () => void;
  onAddReview: (review: Omit<Review, 'id' | 'date'>) => void;
}

export default function ArtisanDetail({
  artisan,
  onBack,
  onRequestQuote,
  onAddReview,
}: ArtisanDetailProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'services' | 'portfolio' | 'reviews'>('overview');

  // Local Review state
  const [rating, setRating] = useState<number>(5);
  const [customerName, setCustomerName] = useState<string>('');
  const [comment, setComment] = useState<string>('');
  const [reviewMessage, setReviewMessage] = useState<string>('');

  const submitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !comment.trim()) {
      alert('Please fill out your name and review text.');
      return;
    }

    onAddReview({
      customerName,
      rating,
      comment,
    });

    setCustomerName('');
    setComment('');
    setRating(5);
    setReviewMessage('Thank you! Your feedback has been published.');
    setTimeout(() => setReviewMessage(''), 3000);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Detail Container */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Back Button */}
        <button
          id="back-to-list-btn"
          onClick={onBack}
          className="flex items-center space-x-2 text-slate-600 hover:text-slate-900 font-semibold mb-6 transition-colors group cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span>Back to Artisan List</span>
        </button>

        {/* Profile Card Hero */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-xs mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6 text-center sm:text-left">
              <div className="relative">
                <img
                  src={artisan.avatar}
                  alt={artisan.name}
                  className="w-24 h-24 rounded-2xl object-cover border-2 border-slate-100 shadow-md"
                  referrerPolicy="no-referrer"
                />
                {artisan.verified && (
                  <span className="absolute -bottom-1 -right-1 bg-emerald-500 text-white p-1 rounded-full border-2 border-white shadow-xs">
                    <ShieldCheck className="w-4 h-4" />
                  </span>
                )}
              </div>

              <div>
                <span className="text-xs bg-indigo-50 border border-indigo-100/55 text-indigo-700 px-3 py-1 rounded-full font-bold uppercase tracking-wider inline-block">
                  {artisan.category}
                </span>
                <h2 className="text-2xl font-black text-slate-900 mt-2">{artisan.name}</h2>
                <p className="text-xs font-semibold text-slate-500">{artisan.title}</p>

                <div className="flex items-center justify-center sm:justify-start space-x-4 mt-3 text-sm">
                  <div className="flex items-center space-x-1 text-amber-500 font-bold">
                    <Star className="w-4 h-4 fill-amber-400 stroke-amber-400" />
                    <span>{artisan.rating.toFixed(1)}</span>
                    <span className="text-xs text-slate-400 font-normal">({artisan.reviews.length} reviews)</span>
                  </div>
                  <span className="text-slate-300">|</span>
                  <div className="flex items-center space-x-1 text-slate-500 text-xs">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>{artisan.location}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA action buttons */}
            <div className="flex flex-col sm:flex-row md:flex-col gap-3 min-w-[200px]">
              <button
                id="request-quote-hero-btn"
                onClick={onRequestQuote}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md shadow-indigo-600/10 cursor-pointer transition-all hover:scale-[1.02]"
              >
                Request Custom Quote
              </button>
              <div className="text-center md:text-right mt-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Estimated Wage</span>
                <span className="text-lg font-black text-slate-900">{artisan.startingPrice}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="border-b border-slate-200 mb-6 flex overflow-x-auto space-x-1 scrollbar-none">
          <button
            id="tab-overview"
            onClick={() => setActiveTab('overview')}
            className={`flex items-center space-x-2 py-3 px-4 text-xs font-bold transition-all relative border-b-2 whitespace-nowrap cursor-pointer ${
              activeTab === 'overview'
                ? 'border-indigo-600 text-indigo-600 font-extrabold'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>Profile Overview</span>
          </button>
          
          <button
            id="tab-services"
            onClick={() => setActiveTab('services')}
            className={`flex items-center space-x-2 py-3 px-4 text-xs font-bold transition-all relative border-b-2 whitespace-nowrap cursor-pointer ${
              activeTab === 'services'
                ? 'border-indigo-600 text-indigo-600 font-extrabold'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Services & Rates</span>
          </button>

          <button
            id="tab-portfolio"
            onClick={() => setActiveTab('portfolio')}
            className={`flex items-center space-x-2 py-3 px-4 text-xs font-bold transition-all relative border-b-2 whitespace-nowrap cursor-pointer ${
              activeTab === 'portfolio'
                ? 'border-indigo-600 text-indigo-600 font-extrabold'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            <span>Portfolio Work</span>
          </button>

          <button
            id="tab-reviews"
            onClick={() => setActiveTab('reviews')}
            className={`flex items-center space-x-2 py-3 px-4 text-xs font-bold transition-all relative border-b-2 whitespace-nowrap cursor-pointer ${
              activeTab === 'reviews'
                ? 'border-indigo-600 text-indigo-600 font-extrabold'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Client Reviews ({artisan.reviews.length})</span>
          </button>
        </div>

        {/* Tab Panel Content */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-xs">
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-3">About the Artisan</h3>
                <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">{artisan.about}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-50">
                <div className="p-4 bg-slate-50 rounded-2xl">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Qualifications</span>
                  <span className="text-sm font-semibold text-slate-800 mt-1 block">{artisan.experience}</span>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Service Base</span>
                  <span className="text-sm font-semibold text-slate-800 mt-1 block">{artisan.location}</span>
                </div>
              </div>

              {/* Direct Verification Contacts */}
              <div className="pt-4 border-t border-slate-50">
                <h3 className="text-base font-bold text-slate-900 mb-3">Contact and Work Options</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 text-slate-600 text-xs">
                    <Mail className="w-4 h-4 text-slate-400" />
                    <span>{artisan.email}</span>
                  </div>
                  <div className="flex items-center space-x-3 text-slate-600 text-xs">
                    <Phone className="w-4 h-4 text-slate-400" />
                    <span>{artisan.phone}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: SERVICES */}
          {activeTab === 'services' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-base font-bold text-slate-900">Task Price Guide</h3>
                <p className="text-xs text-slate-400">Quotes are calculated based on job depth</p>
              </div>

              <div className="space-y-3.5">
                {artisan.services.map((srv) => (
                  <div
                    key={srv.id}
                    className="p-4 border border-slate-100 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center hover:bg-slate-50/50 transition-colors gap-3"
                  >
                    <div className="max-w-xl">
                      <h4 className="text-sm font-bold text-slate-900">{srv.name}</h4>
                      <p className="text-xs text-slate-500 mt-1">{srv.description}</p>
                    </div>
                    <div className="text-right flex items-center sm:flex-col justify-between w-full sm:w-auto">
                      <span className="text-xs font-black text-indigo-600 bg-indigo-50 border border-indigo-100 px-3 py-1.5 rounded-xl block">
                        {srv.price}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-amber-50/50 border border-amber-100 rounded-2xl mt-6 flex items-start space-x-3">
                <div className="text-amber-600 p-1.5 rounded-full bg-amber-100 mt-0.5" >!</div>
                <div>
                  <h4 className="text-xs font-bold text-amber-900">Custom Labor & Design Project?</h4>
                  <p className="text-xs text-amber-800 mt-1">
                    Have a detailed job that isn't listed here? Submit a custom quote containing sketches, blueprints, or a full description by clicking the primary request button.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 3: PORTFOLIO */}
          {activeTab === 'portfolio' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <h3 className="text-base font-bold text-slate-900 mb-4">Completed Works Gallery</h3>
              
              {artisan.portfolio.length === 0 ? (
                <div className="py-12 border-2 border-dashed border-slate-200 rounded-2xl text-center">
                  <span className="text-slate-400 block font-medium">No portfolio work uploaded yet.</span>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {artisan.portfolio.map((item) => (
                    <div
                      key={item.id}
                      className="group border border-slate-100 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all"
                    >
                      <div className="aspect-video overflow-hidden bg-slate-100 relative">
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="p-4">
                        <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                        <p className="text-xs text-slate-500 mt-1">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* TAB 4: REVIEWS */}
          {activeTab === 'reviews' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <h3 className="text-base font-bold text-slate-900 mb-4">Customer Work Summaries</h3>

              <div className="space-y-4">
                {artisan.reviews.map((rev) => (
                  <div key={rev.id} className="p-4 border border-slate-50 rounded-2xl bg-slate-50/20">
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-bold text-slate-800">{rev.customerName}</span>
                        <div className="flex text-amber-400">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3.5 h-3.5 ${
                                i < rev.rating ? 'fill-amber-400 stroke-amber-400' : 'text-slate-200'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <span className="text-[10px] text-slate-400 font-medium">{rev.date}</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed italic">"{rev.comment}"</p>
                  </div>
                ))}
              </div>

              {/* Leave a review locally form */}
              <div className="pt-6 border-t border-slate-100">
                <h4 className="text-sm font-bold text-slate-950 mb-3">Leave a review of your experience</h4>
                {reviewMessage ? (
                  <div className="p-3 bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs font-bold rounded-xl mb-4">
                    {reviewMessage}
                  </div>
                ) : (
                  <form onSubmit={submitReview} className="space-y-4 bg-slate-50/50 p-5 rounded-2xl border border-slate-100">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Your Name</label>
                        <input
                          id="review-name-input"
                          type="text"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="e.g. Rachel Adams"
                          className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-950"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Rating</label>
                        <select
                          id="review-rating-select"
                          value={rating}
                          onChange={(e) => setRating(Number(e.target.value))}
                          className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-950 font-bold"
                        >
                          <option value="5">★★★★★ Excellent (5/5)</option>
                          <option value="4">★★★★☆ Good (4/5)</option>
                          <option value="3">★★★☆☆ Average (3/5)</option>
                          <option value="2">★★☆☆☆ Fair (2/5)</option>
                          <option value="1">★☆☆☆☆ Poor (1/5)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Your Comment</label>
                      <textarea
                        id="review-comment-textarea"
                        rows={3}
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Write details of your job completion..."
                        className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-950 resize-none"
                        required
                      />
                    </div>

                    <button
                      id="submit-review-btn"
                      type="submit"
                      className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold cursor-pointer transition-colors"
                    >
                      Publish Feedback
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
