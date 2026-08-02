import React, { useState } from 'react';
import { Mail, Link as LinkIcon, Code, MapPin, Send, CheckCircle2, Copy } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 2500);
  };

  return (
    <section className="py-24 sm:py-32 px-4 sm:px-8 md:px-16 bg-[#0A0404] relative overflow-hidden" id="contact">
      <div className="relative z-10 max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        
        {/* Left Headline & Form Trigger */}
        <div className="lg:col-span-7 space-y-8">
          <h2 className="font-display text-[64px] sm:text-[90px] md:text-[110px] leading-[0.9] text-white uppercase tracking-tighter">
            LET'S BUILD<br />
            <span className="text-[#E6192E] drop-shadow-[0_0_20px_rgba(230,25,46,0.3)]">TOGETHER</span>
          </h2>

          <p className="font-['Outfit'] text-base sm:text-lg text-white/60 max-w-lg leading-relaxed">
            Open for full-stack web development roles, Next.js / React projects, AI & IoT solutions, robotics workshops, and student tech event collaborations.
          </p>

          {/* Interactive Quick Form */}
          <form onSubmit={handleSubmit} className="bg-[#1A1A1A] p-6 sm:p-8 border border-white/10 space-y-4 max-w-xl">
            <h3 className="font-display text-2xl text-white uppercase tracking-wider mb-2 flex items-center justify-between">
              <span>Direct Message</span>
              <span className="text-xs font-['Outfit'] text-[#E6192E] uppercase">24h Response</span>
            </h3>

            {submitted ? (
              <div className="p-4 bg-[#E6192E]/20 border border-[#E6192E] text-white flex items-center gap-3 animate-in fade-in duration-200">
                <CheckCircle2 size={24} className="text-[#E6192E] shrink-0" />
                <span className="font-['Outfit'] font-bold text-sm">
                  Message sent successfully! Shadin will respond shortly.
                </span>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-['Outfit'] font-bold text-white/40 uppercase mb-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#0A0404] border border-white/10 focus:border-[#E6192E] px-4 py-2.5 text-sm text-white font-['Outfit'] outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-['Outfit'] font-bold text-white/40 uppercase mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="jane@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#0A0404] border border-white/10 focus:border-[#E6192E] px-4 py-2.5 text-sm text-white font-['Outfit'] outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-['Outfit'] font-bold text-white/40 uppercase mb-1">
                    Project / Inquiry Details
                  </label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Tell me about your web, AI, or IoT project..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#0A0404] border border-white/10 focus:border-[#E6192E] px-4 py-2.5 text-sm text-white font-['Outfit'] outline-none transition-colors resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#E6192E] text-white font-display text-2xl uppercase tracking-wider hover:bg-white hover:text-[#0A0404] transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#E6192E]/20"
                >
                  <Send size={20} />
                  <span>SEND A MESSAGE →</span>
                </button>
              </>
            )}
          </form>
        </div>

        {/* Right Info Cards */}
        <div className="lg:col-span-5 space-y-6">
          {/* Email Card */}
          <div
            onClick={() => copyToClipboard('mailshadin@gmail.com', 'email')}
            className="flex items-center gap-6 p-4 sm:p-5 bg-[#1A1A1A] border border-white/10 hover:border-[#E6192E] transition-all group cursor-pointer relative"
          >
            <div className="w-12 h-12 bg-[#0A0404] border border-white/10 flex items-center justify-center group-hover:border-[#E6192E] shrink-0">
              <span className="material-symbols-outlined text-[#E6192E]">mail</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-['Outfit'] font-bold text-white/40 uppercase text-xs">Email</p>
              <p className="font-display text-xl sm:text-2xl text-white group-hover:text-[#E6192E] transition-colors truncate">
                mailshadin@gmail.com
              </p>
            </div>
            <div className="text-white/40 group-hover:text-[#E6192E] shrink-0">
              <Copy size={18} />
            </div>
            {copiedField === 'email' && (
              <span className="absolute top-2 right-2 bg-[#E6192E] text-white text-[10px] font-bold px-2 py-0.5 uppercase">
                Copied!
              </span>
            )}
          </div>

          {/* LinkedIn Card */}
          <a
            href="https://linkedin.com/in/shadin-kappachali"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-6 p-4 sm:p-5 bg-[#1A1A1A] border border-white/10 hover:border-[#E6192E] transition-all group cursor-pointer"
          >
            <div className="w-12 h-12 bg-[#0A0404] border border-white/10 flex items-center justify-center group-hover:border-[#E6192E] shrink-0">
              <span className="material-symbols-outlined text-[#E6192E]">link</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-['Outfit'] font-bold text-white/40 uppercase text-xs">LinkedIn</p>
              <p className="font-display text-xl sm:text-2xl text-white group-hover:text-[#E6192E] transition-colors truncate">
                linkedin.com/in/shadin-kappachali
              </p>
            </div>
          </a>

          {/* GitHub Card */}
          <a
            href="https://github.com/shadinkappachali"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-6 p-4 sm:p-5 bg-[#1A1A1A] border border-white/10 hover:border-[#E6192E] transition-all group cursor-pointer"
          >
            <div className="w-12 h-12 bg-[#0A0404] border border-white/10 flex items-center justify-center group-hover:border-[#E6192E] shrink-0">
              <span className="material-symbols-outlined text-[#E6192E]">code</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-['Outfit'] font-bold text-white/40 uppercase text-xs">GitHub</p>
              <p className="font-display text-xl sm:text-2xl text-white group-hover:text-[#E6192E] transition-colors truncate">
                github.com/shadinkappachali
              </p>
            </div>
          </a>

          {/* Location Card */}
          <div className="flex items-center gap-6 p-4 sm:p-5 bg-[#1A1A1A] border border-white/10 group">
            <div className="w-12 h-12 bg-[#0A0404] border border-white/10 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[#E6192E]">location_on</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-['Outfit'] font-bold text-white/40 uppercase text-xs">Location</p>
              <p className="font-display text-xl sm:text-2xl text-white">
                Kerala, India
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
