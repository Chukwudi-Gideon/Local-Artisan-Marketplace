import React, { useState } from 'react';
import { Artisan, QuoteRequest } from '../types';
import { X, Calendar, DollarSign, FileText, CheckCircle, FlameKindling } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface QuoteFormModalProps {
  artisan: Artisan;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (quote: Omit<QuoteRequest, 'id' | 'createdAt' | 'status'>) => void;
  defaultCustomerName: string;
  defaultCustomerEmail: string;
}

export default function QuoteFormModal({
  artisan,
  isOpen,
  onClose,
  onSubmit,
  defaultCustomerName,
  defaultCustomerEmail,
}: QuoteFormModalProps) {
  const [customerName, setCustomerName] = useState(defaultCustomerName);
  const [customerEmail, setCustomerEmail] = useState(defaultCustomerEmail);
  const [selectedService, setSelectedService] = useState(artisan.services[0]?.name || 'General Inquiry');
  const [details, setDetails] = useState('');
  const [budget, setBudget] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Error checks
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!customerName.trim() || !customerEmail.trim() || !details.trim() || !budget.trim() || !preferredDate) {
      setError('Please fill in all requested fields to submit the quote.');
      return;
    }

    onSubmit({
      artisanId: artisan.id,
      artisanName: artisan.name,
      customerName,
      customerEmail,
      serviceName: selectedService,
      details,
      budget,
      preferredDate,
    });

    setSubmitted(true);
    setError('');

    // Reset fields except defaults
    setTimeout(() => {
      setSubmitted(false);
      onClose();
      // Reset text inputs
      setDetails('');
      setBudget('');
      setPreferredDate('');
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity" onClick={onClose} />

      {/* Modal Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="relative bg-white w-full max-w-lg rounded-2xl shadow-xl overflow-hidden z-10 border border-slate-100"
      >
        {/* Banner with Artisan Subheading */}
        <div className="bg-indigo-600 px-6 py-5 text-white relative">
          <button
            id="close-quote-modal-btn"
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/12 p-1.5 rounded-lg transition-transform hover:scale-105"
          >
            <X className="w-4 h-4" />
          </button>
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-200">Request a Free Quote</p>
          <h2 className="text-xl font-bold mt-1">Connect with {artisan.name}</h2>
          <p className="text-xs text-indigo-100 mt-1">Estimated response: Within 24 Hours</p>
        </div>

        {/* Success Confirmer */}
        {submitted ? (
          <div className="py-12 px-6 text-center">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Inquiry Received Successfully!</h3>
            <p className="text-sm text-slate-500 mt-2">
              Your detailed request was forwarded to {artisan.name}. You will be notified in your Inquiries list once they respond.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {error && (
              <div className="p-3 bg-rose-50 border border-rose-100 text-rose-700 text-xs font-medium rounded-xl">
                {error}
              </div>
            )}

            {/* Customer Details Name & Email */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Your Full Name
                </label>
                <input
                  id="quote-customer-name-input"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Liam Smith"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Email Address
                </label>
                <input
                  id="quote-customer-email-input"
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>
            </div>

            {/* Requested Service Dropdown */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Select Service
              </label>
              <select
                id="quote-service-select"
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
              >
                {artisan.services.map((srv) => (
                  <option key={srv.id} value={srv.name}>
                    {srv.name} — ({srv.price})
                  </option>
                ))}
                <option value="Custom / Other Project">Custom / General Labor Request</option>
              </select>
            </div>

            {/* Target Budget & Date */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center space-x-1">
                  <DollarSign className="w-3.5 h-3.5" />
                  <span>Your Budget</span>
                </label>
                <input
                  id="quote-budget-input"
                  type="text"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="e.g. $150 - $200"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center space-x-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Preferred Date</span>
                </label>
                <input
                  id="quote-date-input"
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>
            </div>

            {/* Description Textarea */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center space-x-1">
                <FileText className="w-3.5 h-3.5" />
                <span>Job Requirements & Details</span>
              </label>
              <textarea
                id="quote-details-textarea"
                rows={4}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Describe your design, dimensions, repair type, or customized garments needed. The more detail, the more precise the quote."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                required
              />
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-3 pt-3">
              <button
                id="cancel-quote-btn"
                type="button"
                onClick={onClose}
                className="w-1/3 py-3 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                id="submit-quote-btn"
                type="submit"
                className="w-2/3 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs"
              >
                Submit Quote Request
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
}
