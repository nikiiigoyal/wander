import React, { useState } from 'react';
import { X, Mail, Lock, User, Sparkles, CheckCircle2, Bookmark, Trash2, ArrowRight } from 'lucide-react';
import { UserProfile, Itinerary } from '@/types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile | null;
  onLogin: (user: UserProfile) => void;
  onLogout: () => void;
  savedTrips: Itinerary[];
  onOpenSavedTrip: (itinerary: Itinerary) => void;
  onDeleteSavedTrip: (id: string) => void;
}

export default function AuthModal({
  isOpen,
  onClose,
  user,
  onLogin,
  onLogout,
  savedTrips,
  onOpenSavedTrip,
  onDeleteSavedTrip,
}: AuthModalProps) {
  if (!isOpen) return null;

  const [mode, setMode] = useState<'login' | 'signup' | 'trips'>(user ? 'trips' : 'login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Please enter both email and password.');
      return;
    }

    const userName = name.trim() || email.split('@')[0];
    const newUser: UserProfile = {
      name: userName.charAt(0).toUpperCase() + userName.slice(1),
      email: email.trim(),
      avatarUrl: `https://api.dicebear.com/7.x/micah/svg?seed=${encodeURIComponent(email)}`,
      savedTripsCount: savedTrips.length,
    };

    onLogin(newUser);
    setError('');
    onClose();
  };

  const handleQuickLogin = (provider: 'Google' | 'Apple') => {
    const newUser: UserProfile = {
      name: `${provider} Traveler`,
      email: `traveler@${provider.toLowerCase()}.com`,
      avatarUrl: `https://api.dicebear.com/7.x/micah/svg?seed=${provider}`,
      savedTripsCount: savedTrips.length,
    };
    onLogin(newUser);
    setError('');
    onClose();
  };

  return (
    <div
      id="auth-modal-overlay"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fadeIn"
      onClick={onClose}
    >
      <div
        id="auth-container"
        className="relative w-full max-w-md bg-white rounded-[32px] shadow-2xl overflow-hidden my-auto flex flex-col border border-gray-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 sm:p-7 border-b border-gray-100 bg-[#fbf9f7] flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-wandor-prompt">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Wandor Passport
            </div>
            <h3 className="text-xl font-bold text-wandor-text mt-0.5">
              {user ? `Hello, ${user.name}!` : mode === 'login' ? 'Welcome Back' : 'Create Account'}
            </h3>
          </div>

          <button
            id="close-auth-btn"
            type="button"
            onClick={onClose}
            className="w-9 h-9 bg-white hover:bg-gray-100 rounded-full flex items-center justify-center shadow-sm border border-gray-200 transition-all hover:scale-105"
            aria-label="Close"
          >
            <X className="w-4 h-4 text-wandor-text" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-7">
          {user ? (
            /* Logged-in profile and saved trips view */
            <div className="space-y-5">
              <div className="flex items-center gap-3.5 p-3.5 bg-[#faf8f6] rounded-2xl border border-gray-200">
                <img
                  src={user.avatarUrl}
                  alt={user.name}
                  className="w-12 h-12 rounded-full border-2 border-white shadow-sm bg-white"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-sm text-wandor-text truncate">{user.name}</h4>
                  <p className="text-xs text-gray-500 truncate">{user.email}</p>
                </div>
                <button
                  type="button"
                  onClick={onLogout}
                  className="text-xs text-red-600 font-semibold hover:underline"
                >
                  Logout
                </button>
              </div>

              {/* Saved Trips Section */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-wandor-text flex items-center gap-1.5">
                    <Bookmark className="w-3.5 h-3.5 text-wandor-prompt" />
                    Saved Itineraries ({savedTrips.length})
                  </h4>
                </div>

                {savedTrips.length === 0 ? (
                  <div className="text-center py-8 px-4 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                    <p className="text-xs text-gray-500">
                      No saved trips yet. Generate an itinerary and click "Save Trip"!
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                    {savedTrips.map((trip) => (
                      <div
                        key={trip.id}
                        className="flex items-center justify-between p-3 bg-white hover:bg-gray-50 rounded-xl border border-gray-200 shadow-sm transition-all group"
                      >
                        <div
                          className="flex items-center gap-3 min-w-0 cursor-pointer flex-1"
                          onClick={() => {
                            onOpenSavedTrip(trip);
                            onClose();
                          }}
                        >
                          <img
                            src={trip.coverImage}
                            alt={trip.destination}
                            className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
                          />
                          <div className="min-w-0">
                            <h5 className="text-xs font-bold text-wandor-text truncate group-hover:text-wandor-prompt">
                              {trip.destination}
                            </h5>
                            <p className="text-[11px] text-gray-400">
                              {trip.durationDays} Days • {trip.createdAt}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              onOpenSavedTrip(trip);
                              onClose();
                            }}
                            className="p-1.5 text-gray-400 hover:text-wandor-prompt hover:bg-gray-100 rounded-lg"
                            title="View Itinerary"
                          >
                            <ArrowRight className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteSavedTrip(trip.id)}
                            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                            title="Delete Saved Trip"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Login / Sign Up Form */
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-2.5 text-xs text-red-600 bg-red-50 rounded-xl border border-red-100">
                  {error}
                </div>
              )}

              {mode === 'signup' && (
                <div>
                  <label className="block text-xs font-semibold text-wandor-text mb-1">
                    Your Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Jane Traveler"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-10 pr-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-wandor-text focus:bg-white focus:outline-none focus:border-wandor-prompt"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-wandor-text mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="email"
                    placeholder="traveler@wandor.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full pl-10 pr-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-wandor-text focus:bg-white focus:outline-none focus:border-wandor-prompt"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-wandor-text mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full pl-10 pr-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-wandor-text focus:bg-white focus:outline-none focus:border-wandor-prompt"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-wandor-dark hover:bg-[#333] text-white rounded-xl text-xs font-semibold uppercase tracking-wider transition-all shadow-sm active:scale-98 mt-2"
              >
                {mode === 'login' ? 'Sign In to Wandor' : 'Create Free Account'}
              </button>

              <div className="relative my-4 text-center">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200" />
                </div>
                <span className="relative px-3 bg-white text-[11px] font-medium text-gray-400 uppercase">
                  Or continue with
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleQuickLogin('Google')}
                  className="py-2 px-3 border border-gray-200 hover:bg-gray-50 rounded-xl text-xs font-medium text-wandor-text transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Google</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickLogin('Apple')}
                  className="py-2 px-3 border border-gray-200 hover:bg-gray-50 rounded-xl text-xs font-medium text-wandor-text transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Apple</span>
                </button>
              </div>

              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setMode(mode === 'login' ? 'signup' : 'login');
                    setError('');
                  }}
                  className="text-xs text-wandor-prompt font-semibold hover:underline"
                >
                  {mode === 'login'
                    ? "Don't have an account? Sign up free"
                    : 'Already have an account? Sign in'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
