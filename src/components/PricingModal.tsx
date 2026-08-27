import React, { useState } from 'react';
import { X, Check, Sparkles, Zap, Shield, Crown } from 'lucide-react';

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPlan?: (planName: string) => void;
}

export default function PricingModal({ isOpen, onClose, onSelectPlan }: PricingModalProps) {
  if (!isOpen) return null;

  const [isAnnual, setIsAnnual] = useState(true);

  const plans = [
    {
      name: 'Explorer Free',
      badge: 'Always Free',
      description: 'Ideal for weekend getaways and discovering new destinations.',
      price: '$0',
      period: 'forever',
      features: [
        'Unlimited AI itinerary generations',
        'Daily morning, afternoon & evening plans',
        'Curated culinary and cafe recommendations',
        'Checkable packing checklists',
        'Standard trip export & share links',
      ],
      cta: 'Current Plan',
      highlighted: false,
    },
    {
      name: 'Wanderlust Pro',
      badge: 'Most Popular',
      description: 'Full travel companion with offline maps, flight sync & concierge support.',
      price: isAnnual ? '$8' : '$12',
      period: isAnnual ? '/ month (billed yearly)' : '/ month',
      features: [
        'Everything in Explorer Free',
        'Interactive Google Maps offline waypoints',
        'Real-time flight & hotel price drop alerts',
        'AI budget optimizer & currency conversions',
        'Multi-traveler collaborative planning',
        'Unlimited image & moodboard inspirations',
        'High-resolution PDF booklet export',
      ],
      cta: 'Upgrade to Pro',
      highlighted: true,
    },
    {
      name: 'Globetrotter Club',
      badge: 'Ultimate Luxury',
      description: 'Bespoke concierge with 24/7 on-trip AI agent and live bookings.',
      price: isAnnual ? '$19' : '$25',
      period: isAnnual ? '/ month (billed yearly)' : '/ month',
      features: [
        'Everything in Wanderlust Pro',
        '24/7 WhatsApp AI concierge during trips',
        'Secret Michelin-starred reservation assists',
        'Custom private guided tour bookings',
        'VIP lounge access passes & travel insurance perks',
      ],
      cta: 'Get Globetrotter',
      highlighted: false,
    },
  ];

  return (
    <div
      id="pricing-modal-overlay"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 md:p-8 animate-fadeIn"
      onClick={onClose}
    >
      <div
        id="pricing-container"
        className="relative w-full max-w-5xl bg-[#f0d7be] rounded-[32px] shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col border border-gray-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="p-6 sm:p-8 border-b border-gray-100 bg-[#fbf9f7] text-center flex-shrink-0 relative">
          <button
            id="close-pricing-btn"
            type="button"
            onClick={onClose}
            className="absolute top-6 right-6 w-10 h-10 bg-white hover:bg-gray-100 rounded-full flex items-center justify-center shadow-sm border border-gray-200 transition-all hover:scale-105"
            aria-label="Close pricing"
          >
            <X className="w-5 h-5 text-wandor-text" />
          </button>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-gray-200 rounded-full text-xs font-bold uppercase tracking-wider text-wandor-prompt mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Transparent Pricing
          </div>

          <h2 className="font-sans text-2xl sm:text-3xl font-bold text-wandor-text">
            Simple Plans for Boundless Adventures
          </h2>
          <p className="text-sm text-wandor-muted mt-1 max-w-xl mx-auto">
            Choose the plan that fits your travel style. Upgrade, downgrade, or cancel anytime.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-3 mt-5">
            <span className={`text-xs font-semibold ${!isAnnual ? 'text-wandor-text' : 'text-wandor-muted'}`}>
              Monthly
            </span>
            <button
              type="button"
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative w-12 h-6 bg-wandor-dark rounded-full transition-colors p-1"
            >
              <div
                className={`w-4 h-4 rounded-full bg-white transition-transform ${
                  isAnnual ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
            <span className={`text-xs font-semibold ${isAnnual ? 'text-wandor-text' : 'text-wandor-muted'}`}>
              Yearly <span className="text-[#2e7d32] font-bold text-[11px] bg-green-50 px-2 py-0.5 rounded-full">Save 30%</span>
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 bg-[#fafafa]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan, idx) => (
              <div
                key={idx}
                className={`rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 ${
                  plan.highlighted
                    ? 'bg-white border-2 border-wandor-prompt shadow-xl relative'
                    : 'bg-white border border-gray-200 shadow-sm hover:shadow-md'
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-wandor-prompt text-white rounded-full text-[11px] font-bold uppercase tracking-wider shadow-sm">
                    {plan.badge}
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-wandor-text">{plan.name}</h3>
                    {!plan.highlighted && (
                      <span className="text-[11px] font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-gray-500 mt-2 min-h-[32px] leading-relaxed">
                    {plan.description}
                  </p>

                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-extrabold text-wandor-text">{plan.price}</span>
                      <span className="text-xs text-gray-500">{plan.period}</span>
                    </div>
                  </div>

                  {/* Feature list */}
                  <div className="mt-6 space-y-2.5">
                    {plan.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2 text-xs text-gray-700">
                        <Check className="w-3.5 h-3.5 text-wandor-prompt flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (onSelectPlan) onSelectPlan(plan.name);
                    onClose();
                  }}
                  className={`w-full mt-6 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all active:scale-95 ${
                    plan.highlighted
                      ? 'bg-wandor-prompt hover:bg-[#7a4825] text-white shadow-md'
                      : 'bg-wandor-dark hover:bg-[#333] text-white'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-white border-t border-gray-100 flex items-center justify-between text-xs text-wandor-muted flex-shrink-0">
          <span>All paid plans include a 14-day money back guarantee</span>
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
