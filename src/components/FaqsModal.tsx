import React, { useState } from 'react';
import { X, ChevronDown, ChevronUp, HelpCircle, Search, Sparkles } from 'lucide-react';
import { FAQS_DATA } from '@/data/faqsData';

interface FaqsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CATEGORIES = ['All', 'General', 'Planning', 'Pricing', 'Features'];

export default function FaqsModal({ isOpen, onClose }: FaqsModalProps) {
  if (!isOpen) return null;

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({
    'faq-1': true,
    'faq-2': true,
  });

  const toggleItem = (id: string) => {
    setOpenItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredFaqs = FAQS_DATA.filter((item) => {
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch =
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div
      id="faqs-modal-overlay"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 md:p-8 animate-fadeIn"
      onClick={onClose}
    >
      <div
        id="faqs-container"
        className="relative w-full max-w-3xl bg-white rounded-[32px] shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col border border-gray-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="p-6 sm:p-8 border-b border-gray-100 bg-[#fbf9f7] flex-shrink-0">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-wandor-prompt mb-1.5">
                <HelpCircle className="w-4 h-4" /> Frequently Asked Questions
              </div>
              <h2 className="font-sans text-2xl sm:text-3xl font-bold text-wandor-text">
                Everything you need to know about Wandor
              </h2>
              <p className="text-sm text-wandor-muted mt-1">
                Learn how our AI travel planner curates bespoke itineraries, tips, and bookings.
              </p>
            </div>

            <button
              id="close-faqs-btn"
              type="button"
              onClick={onClose}
              className="w-10 h-10 bg-white hover:bg-gray-100 rounded-full flex items-center justify-center shadow-sm border border-gray-200 transition-all hover:scale-105"
              aria-label="Close FAQs"
            >
              <X className="w-5 h-5 text-wandor-text" />
            </button>
          </div>

          {/* Search & Filter */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-6">
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search questions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-full text-sm text-wandor-text placeholder:text-gray-400 focus:outline-none focus:border-wandor-prompt focus:ring-1 focus:ring-wandor-prompt"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-wandor-dark text-white shadow-sm'
                      : 'bg-white text-wandor-muted hover:text-wandor-text border border-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* FAQs Accordion Body (Scrollable) */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-3 bg-[#fafafa]">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-sm font-medium text-wandor-muted">
                No questions found matching "{searchQuery}".
              </p>
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpenItem = !!openItems[faq.id];
              return (
                <div
                  key={faq.id}
                  className="bg-white rounded-2xl border border-gray-200/80 overflow-hidden transition-all duration-200 shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(faq.id)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 hover:bg-gray-50/80 transition-colors"
                  >
                    <span className="font-semibold text-sm sm:text-base text-wandor-text">
                      {faq.question}
                    </span>
                    <div className="p-1 rounded-full bg-gray-100 text-gray-500 flex-shrink-0">
                      {isOpenItem ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>

                  {isOpenItem && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100 bg-[#fefdfc]">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Footer Contact */}
        <div className="p-4 bg-white border-t border-gray-100 flex items-center justify-between text-xs text-wandor-muted flex-shrink-0">
          <span>Need custom planning support? Reach out at support@wandor.travel</span>
          <button
            type="button"
            onClick={onClose}
            className="font-semibold text-wandor-text hover:text-wandor-prompt"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
