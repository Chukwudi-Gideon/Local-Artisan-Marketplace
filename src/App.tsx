import React, { useState, useEffect } from 'react';
import { Artisan, QuoteRequest, Review } from './types';
import { INITIAL_ARTISANS } from './data';
import Header from './components/Header';
import CustomerDashboard from './components/CustomerDashboard';
import ArtisanDashboard from './components/ArtisanDashboard';
import ArtisanDetail from './components/ArtisanDetail';
import QuoteFormModal from './components/QuoteFormModal';

// Seed initial mock quotes
const SEED_QUOTES: QuoteRequest[] = [
  {
    id: 'q-seed-1',
    artisanId: 'art-1',
    artisanName: 'Marcus Vance',
    customerName: 'Sarah Jenkins',
    customerEmail: 'sarah.j@example.com',
    serviceName: 'Electrical Panel Maintenance',
    details: 'Hello Marcus, our basement circuit box is occasionally making low buzzing sounds and we noticed some flickering in the laundry area lights. We would love a professional safety inspection and diagnostic review. Let us know if you are free soon!',
    budget: '$200',
    preferredDate: '2026-06-15',
    createdAt: '2026-06-08',
    status: 'pending',
  },
  {
    id: 'q-seed-2',
    artisanId: 'art-2',
    artisanName: 'Silas Thorne',
    customerName: 'Rachel Adams',
    customerEmail: 'rachel@example.com',
    serviceName: 'Solid Wood Table Restoration',
    details: 'Hello Silas! We have a beautiful old farmhouse oak table. The sealant has worn off completely in the center and has water rings. It needs some light sanding and a fresh layer of eco wax oils. Could we schedule this soon?',
    budget: '$300',
    preferredDate: '2026-06-20',
    createdAt: '2026-06-07',
    status: 'accepted',
    artisanNote: 'I can happily tackle this farmhouse tablescape on June 20. I will bring my dustless sanding equipment. Starting estimate is $250. Let me know if that works for you!',
  }
];

export default function App() {
  // Load artisans from localStorage or fallback to standard seeds
  const [artisans, setArtisans] = useState<Artisan[]>(() => {
    const saved = localStorage.getItem('artisan_marketplace_profiles');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse artisans from storage', e);
      }
    }
    return INITIAL_ARTISANS;
  });

  // Load quotes from localStorage or fallback to seed quotes
  const [quotes, setQuotes] = useState<QuoteRequest[]>(() => {
    const saved = localStorage.getItem('artisan_marketplace_quotes');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse quotes from storage', e);
      }
    }
    return SEED_QUOTES;
  });

  // Role State: 'customer' or 'artisan'
  const [currentRole, setCurrentRole] = useState<'customer' | 'artisan'>('customer');

  // Artisan ID being managed inside the Artisan Portal
  const [selectedArtisanId, setSelectedArtisanId] = useState<string>(() => {
    return artisans[0]?.id || 'art-1';
  });

  // Active Artisan ID being viewed by a Customer (null means browsing lists)
  const [viewingArtisanId, setViewingArtisanId] = useState<string | null>(null);

  // Quote Request dialog trigger
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  // Default customer mock profile (editable inside modal submit)
  const customerName = 'Sarah Jenkins';
  const customerEmail = 'sarah.j@example.com';

  // Synchronize state changes to localStorage
  useEffect(() => {
    localStorage.setItem('artisan_marketplace_profiles', JSON.stringify(artisans));
  }, [artisans]);

  useEffect(() => {
    localStorage.setItem('artisan_marketplace_quotes', JSON.stringify(quotes));
  }, [quotes]);

  // Find active artisan details
  const activeArtisan = artisans.find((a) => a.id === viewingArtisanId);
  const managedArtisan = artisans.find((a) => a.id === selectedArtisanId) || artisans[0];

  // List of simple name-ID pairs for dashboard selector
  const artisanProfilesRefList = artisans.map((art) => ({
    id: art.id,
    name: art.name,
  }));

  // Handle a newly submitted quote request
  const handleCreateQuoteRequest = (newQuoteData: Omit<QuoteRequest, 'id' | 'createdAt' | 'status'>) => {
    const newQuote: QuoteRequest = {
      ...newQuoteData,
      id: `quote-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
      status: 'pending',
    };

    setQuotes((prev) => [newQuote, ...prev]);
  };

  // Handle response back from artisan Dashboard (accept / decline / complete)
  const handleRespondToQuote = (
    quoteId: string,
    status: 'accepted' | 'declined' | 'completed',
    note?: string
  ) => {
    setQuotes((prev) =>
      prev.map((q) => {
        if (q.id === quoteId) {
          return {
            ...q,
            status,
            artisanNote: note || q.artisanNote,
          };
        }
        return q;
      })
    );
  };

  // Handle client marking service as complete
  const handleClientCompleteQuote = (quoteId: string) => {
    setQuotes((prev) =>
      prev.map((q) => {
        if (q.id === quoteId) {
          return {
            ...q,
            status: 'completed',
            artisanNote: 'Marked as completed by client.',
          };
        }
        return q;
      })
    );
  };

  // Handle Artisan updating their profile specifications
  const handleUpdateArtisanProfile = (updatedProfile: Artisan) => {
    setArtisans((prev) =>
      prev.map((art) => (art.id === updatedProfile.id ? updatedProfile : art))
    );
  };

  // Handle adding custom client reviews on profile pages
  const handleAddReview = (newReviewData: Omit<Review, 'id' | 'date'>) => {
    if (!viewingArtisanId) return;

    const newReview: Review = {
      ...newReviewData,
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
    };

    setArtisans((prev) =>
      prev.map((art) => {
        if (art.id === viewingArtisanId) {
          const updatedReviews = [newReview, ...art.reviews];
          const totalRating = updatedReviews.reduce((sum, r) => sum + r.rating, 0);
          const averageRating = Number((totalRating / updatedReviews.length).toFixed(1));
          return {
            ...art,
            reviews: updatedReviews,
            rating: averageRating,
            reviewCount: updatedReviews.length,
          };
        }
        return art;
      })
    );
  };

  // Filter quotes belonging to active managed Artisan
  const filteredArtisanQuotes = quotes.filter((q) => q.artisanId === selectedArtisanId);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans antialiased text-slate-800">
      {/* Universal Sticky Header */}
      <Header
        currentRole={currentRole}
        onChangeRole={(role) => {
          setCurrentRole(role);
          setViewingArtisanId(null); // Clear any detail viewer inside customer
        }}
        artisanProfiles={artisanProfilesRefList}
        selectedArtisanId={selectedArtisanId}
        onSelectArtisanId={setSelectedArtisanId}
        customerName={customerName}
      />

      {/* Main Body Render Blocks */}
      <main className="flex-1">
        {currentRole === 'customer' ? (
          // CUSTOMER INTERFACES
          viewingArtisanId && activeArtisan ? (
            <ArtisanDetail
              artisan={activeArtisan}
              onBack={() => setViewingArtisanId(null)}
              onRequestQuote={() => setIsQuoteModalOpen(true)}
              onAddReview={handleAddReview}
            />
          ) : (
            <CustomerDashboard
              artisans={artisans}
              onViewArtisan={setViewingArtisanId}
              quotes={quotes}
              onCompleteQuote={handleClientCompleteQuote}
            />
          )
        ) : (
          // ARTISAN INTERFACES
          managedArtisan && (
            <ArtisanDashboard
              artisan={managedArtisan}
              artisanQuotes={filteredArtisanQuotes}
              onUpdateArtisan={handleUpdateArtisanProfile}
              onRespondQuote={handleRespondToQuote}
            />
          )
        )}
      </main>

      {/* Quote Dialog Form Overlay */}
      {viewingArtisanId && activeArtisan && (
        <QuoteFormModal
          artisan={activeArtisan}
          isOpen={isQuoteModalOpen}
          onClose={() => setIsQuoteModalOpen(false)}
          onSubmit={handleCreateQuoteRequest}
          defaultCustomerName={customerName}
          defaultCustomerEmail={customerEmail}
        />
      )}

      {/* Modern Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <span className="text-white font-bold tracking-tight text-base">
              Artisan<span className="text-indigo-500">Sync</span>
            </span>
            <p className="text-xs text-slate-500 mt-1">Connecting premium neighborhood service specialists with smart homeowners.</p>
          </div>
          <div className="flex items-center space-x-6 text-xs font-semibold">
            <span className="hover:text-white transition-colors cursor-pointer">Safety Guidelines</span>
            <span className="hover:text-white transition-colors cursor-pointer">Service Terms</span>
            <span className="hover:text-white transition-colors cursor-pointer">Community Support</span>
          </div>
          <span className="text-[10px] text-slate-600">
            &copy; 2026 ArtisanSync Inc. All rights protected under local marketplace rules.
          </span>
        </div>
      </footer>
    </div>
  );
}
