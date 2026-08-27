import React, { useRef, useState } from 'react';
import { Upload, Check, Sparkles, X, Compass } from 'lucide-react';

interface PromptCardProps {
  prompt: string;
  setPrompt: (value: string) => void;
  selectedFile: string | null;
  setSelectedFile: (file: string | null) => void;
  onPlanTrip: () => void;
  isLoading: boolean;
}

const QUICK_SUGGESTIONS = [
  { label: '🎌 Japan 7-Day Food & Cafes', text: "I'm planning a 7-day trip to Japan in October. I love food, hidden cafes, scenic hikes, and want to avoid crowds." },
  { label: '🍋 Italy Amalfi & Rome 6-Day', text: "I'm planning a 6-day scenic getaway to Italy along the Amalfi Coast and Rome. I want artisanal food, scenic coastal walks, and historic sunsets." },
  { label: '🏔️ Swiss Alps 5-Day Hikes', text: "I'm planning a 5-day mountain escape to Switzerland. I want panoramic alpine hikes, scenic train journeys, and cozy village stays." },
  { label: '🌋 Iceland Northern Lights 6-Day', text: "I'm planning a 6-day road trip along Iceland's South Coast in November. I want to chase the Northern Lights, see ice caves, and soak in hot springs." },
  { label: '🌴 Bali Slow Travel 7-Day', text: "I want a 7-day soulful itinerary in Bali. I love wellness spas, jungle waterfalls, healthy cafes, and coastal sunsets away from tourist hubs." },
];

export default function PromptCard({
  prompt,
  setPrompt,
  selectedFile,
  setSelectedFile,
  onPlanTrip,
  isLoading,
}: PromptCardProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file.name);
    }
  };

  const removeFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (prompt.trim() && !isLoading) {
        onPlanTrip();
      }
    }
  };

  return (
    <div className="flex flex-col items-center w-full">
      {/* Liquid glass prompt card */}
      <div
        id="prompt-card"
        className="relative w-[701px] max-md:w-[calc(100vw-48px)] min-h-[208px] bg-white/[0.06] border-[3px] border-white rounded-[44px] shadow-[0_0_4px_0_rgba(0,0,0,0.15)] overflow-hidden backdrop-blur-[20px] transition-all duration-300 focus-within:shadow-[0_8px_32px_0_rgba(0,0,0,0.12)] focus-within:border-white/90"
      >
        {/* Editable Prompt Textarea */}
        <div className="absolute left-[29px] top-[24px] right-[29px] bottom-[76px] flex flex-col justify-start">
          <textarea
            id="prompt-input"
            ref={textareaRef}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Tell us where you want to go, for how long, and what you love..."
            rows={3}
            className="w-full h-full resize-none bg-transparent border-none outline-none font-sans text-xl max-md:text-[17px] font-medium text-wandor-prompt placeholder:text-wandor-prompt/55 leading-relaxed break-words text-left selection:bg-[#905831]/20"
          />
        </div>

        {/* Selected file indicator badge */}
        {selectedFile && (
          <div className="absolute left-[78px] top-[141px] flex items-center gap-1.5 px-3 py-1 bg-white/70 backdrop-blur-md rounded-full text-xs font-medium text-wandor-text border border-white/80 animate-fadeIn">
            <span className="truncate max-w-[140px] max-md:max-w-[80px]">{selectedFile}</span>
            <button
              type="button"
              onClick={removeFile}
              className="p-0.5 hover:bg-black/10 rounded-full transition-colors"
              title="Remove attachment"
            >
              <X className="w-3 h-3 text-wandor-muted hover:text-black" />
            </button>
          </div>
        )}

        {/* Hidden file input */}
        <input
          id="prompt-file-input"
          ref={fileInputRef}
          type="file"
          accept="image/*,.pdf"
          className="hidden"
          onChange={handleFileChange}
        />

        {/* Upload button */}
        <button
          id="prompt-upload-btn"
          type="button"
          onClick={handleUploadClick}
          aria-label="Upload inspiration"
          className="absolute left-[21px] top-[137px] w-11 h-11 bg-transparent border border-white/70 rounded-full cursor-pointer flex items-center justify-center backdrop-blur-[14px] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2 group"
          title={selectedFile ? `Attached: ${selectedFile}` : 'Upload inspiration photo or PDF'}
        >
          {selectedFile ? (
            <Check className="w-[18px] h-[18px] text-[#2e7d32] flex-shrink-0" />
          ) : (
            <Upload className="w-[18px] h-[18px] text-wandor-text group-hover:text-black flex-shrink-0 transition-colors" />
          )}
        </button>

        {/* Suggestions toggle chip inside card */}
        <button
          type="button"
          onClick={() => setShowSuggestions(!showSuggestions)}
          className="absolute left-[78px] top-[141px] max-md:hidden flex items-center gap-1.5 px-3 py-1.5 bg-white/30 hover:bg-white/50 backdrop-blur-md rounded-full text-xs font-medium text-wandor-text border border-white/40 transition-colors"
          style={{ display: selectedFile ? 'none' : 'flex' }}
        >
          <Sparkles className="w-3.5 h-3.5 text-wandor-prompt" />
          <span>Ideas</span>
        </button>

        {/* Plan My Trip CTA button inside card */}
        <button
          id="prompt-plan-btn"
          type="button"
          onClick={onPlanTrip}
          disabled={isLoading || !prompt.trim()}
          className="absolute bottom-[21px] right-[21px] w-[156px] h-14 bg-black border-none rounded-[44px] shadow-[0_0_2px_0_rgba(0,0,0,0.05)] cursor-pointer flex items-center justify-center font-sans text-base font-medium text-[#fafafa] uppercase tracking-[0.02em] transition-all hover:bg-[#333] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed group"
        >
          {isLoading ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span className="text-sm">Crafting...</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <span>Plan My Trip</span>
            </div>
          )}
        </button>
      </div>

      {/* Quick Inspiration Pills */}
      {showSuggestions && (
        <div className="mt-4 w-[701px] max-md:w-[calc(100vw-48px)] p-3.5 bg-white/80 backdrop-blur-xl rounded-2xl border border-white/60 shadow-lg animate-fadeIn flex flex-col gap-2 z-10">
          <div className="flex items-center justify-between text-xs font-semibold text-wandor-muted px-1 uppercase tracking-wider">
            <span className="flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-wandor-prompt" /> Quick Destinations
            </span>
            <button
              type="button"
              onClick={() => setShowSuggestions(false)}
              className="text-wandor-muted hover:text-black"
            >
              Close
            </button>
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            {QUICK_SUGGESTIONS.map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setPrompt(item.text);
                  setShowSuggestions(false);
                  textareaRef.current?.focus();
                }}
                className="text-xs px-3 py-1.5 bg-white hover:bg-[#f5ebe4] text-wandor-text hover:text-wandor-prompt rounded-full border border-gray-200 transition-all text-left font-medium shadow-sm hover:scale-[1.02]"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
