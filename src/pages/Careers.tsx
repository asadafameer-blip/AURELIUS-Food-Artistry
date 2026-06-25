import React, { useState } from 'react';
import { Briefcase, ArrowRight, ShieldCheck, Mail, MapPin, Sparkles, Send } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { JOB_LISTINGS } from '../data';

export default function Careers() {
  const [selectedJob, setSelectedJob] = useState<typeof JOB_LISTINGS[0] | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    experience: '3-5 years',
    coverLetter: '',
    resumeLink: ''
  });
  const [isApplied, setIsApplied] = useState(false);

  const handleApplyClick = (job: typeof JOB_LISTINGS[0]) => {
    setSelectedJob(job);
    setIsApplied(false);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.resumeLink) {
      setIsApplied(true);
      setFormData({ name: '', email: '', phone: '', experience: '3-5 years', coverLetter: '', resumeLink: '' });
    }
  };

  return (
    <PageTransition>
      {/* Careers Header banner */}
      <section className="relative py-20 bg-charcoal-900/30 border-b border-charcoal-900 overflow-hidden -mt-24">
        <div className="absolute inset-0 z-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=1600"
            alt="Careers background"
            className="w-full h-full object-cover filter brightness-[0.2]"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950 via-transparent to-charcoal-950" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-4 pt-12">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">The Guild</span>
          <h1 className="font-serif text-4xl sm:text-5xl text-white font-extrabold tracking-tight">
            Gastronomy Careers
          </h1>
          <p className="text-sm text-gold-100/70 max-w-xl mx-auto font-light leading-relaxed">
            Unite your passion with the finest culinary crafts. Work alongside world-class sommeliers, master pastry chefs, and executive kitchen operators.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Job listings list (Left Column) */}
          <div className="lg:col-span-7 space-y-8" id="careers-job-list">
            <h2 className="font-serif text-2xl text-white font-bold tracking-tight mb-6">
              Open Positions in our Beverly Hills Salon
            </h2>

            <div className="space-y-6">
              {JOB_LISTINGS.map((job) => (
                <div
                  key={job.id}
                  id={`job-card-${job.id}`}
                  className="bg-charcoal-900/40 border border-charcoal-900 p-6 sm:p-8 rounded-sm hover:border-gold-500/20 transition-all space-y-4 text-left"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-gold-500">
                        {job.department} &bull; {job.type}
                      </span>
                      <h3 className="font-serif text-lg text-white font-bold tracking-wide">
                        {job.title}
                      </h3>
                    </div>
                    <span className="text-xs font-mono font-medium text-gold-400 bg-gold-500/5 border border-gold-500/10 px-3 py-1.5 rounded-sm">
                      {job.salary}
                    </span>
                  </div>

                  <p className="text-xs text-charcoal-400 leading-relaxed font-light">
                    {job.description}
                  </p>

                  <div className="space-y-2">
                    <h4 className="text-xs font-mono font-semibold text-white uppercase tracking-wider">Candidate Requirements:</h4>
                    <ul className="space-y-1.5 text-xs text-charcoal-400 font-light list-disc list-inside">
                      {job.requirements.map((req, index) => (
                        <li key={index} className="leading-relaxed">{req}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-charcoal-900 flex justify-between items-center">
                    <div className="flex items-center gap-1.5 text-[11px] text-charcoal-500 font-mono">
                      <MapPin size={12} className="text-gold-500" />
                      <span>{job.location}</span>
                    </div>

                    <button
                      onClick={() => handleApplyClick(job)}
                      className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 text-charcoal-950 px-5 py-2.5 text-xs font-semibold uppercase tracking-widest rounded-sm transition-all cursor-pointer"
                    >
                      Apply For This Role
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive application form (Right Column) */}
          <div className="lg:col-span-5">
            {selectedJob ? (
              <div className="bg-charcoal-900 border border-gold-500/20 p-8 rounded-sm space-y-6 sticky top-24" id="careers-application-form-panel">
                
                <div className="flex justify-between items-start border-b border-charcoal-850 pb-4">
                  <div className="text-left space-y-0.5">
                    <span className="text-[10px] font-mono uppercase text-gold-500">Active Application</span>
                    <h3 className="font-serif text-base text-white font-bold leading-snug">{selectedJob.title}</h3>
                  </div>
                  <button
                    onClick={() => setSelectedJob(null)}
                    className="text-charcoal-500 hover:text-gold-500 text-xs font-mono uppercase cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>

                {isApplied ? (
                  <div className="text-center py-8 space-y-4" id="application-success-state">
                    <div className="w-12 h-12 bg-gold-500/10 border border-gold-500 rounded-full flex items-center justify-center mx-auto text-gold-500">
                      <ShieldCheck size={24} />
                    </div>
                    <h4 className="font-serif text-lg text-white font-bold">Resume Cataloged</h4>
                    <p className="text-xs text-charcoal-400 leading-relaxed font-light max-w-xs mx-auto">
                      Thank you. Your dossier has successfully been logged in our Private Talent Vault. Chef Mercer and our General Managers will audit your credentials and contact you within 5 business days.
                    </p>
                    <button
                      onClick={() => setSelectedJob(null)}
                      className="bg-charcoal-950 border border-charcoal-800 text-charcoal-500 hover:text-gold-500 px-5 py-2 text-xs font-semibold uppercase tracking-widest rounded-sm cursor-pointer"
                    >
                      Close Panel
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4 text-left">
                    
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-widest text-gold-300 font-semibold font-mono" htmlFor="app-name">
                        Your Full Name *
                      </label>
                      <input
                        id="app-name"
                        type="text"
                        required
                        placeholder="Julian Vance"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold-500/50 text-white rounded-sm px-3.5 py-2.5 text-xs focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-widest text-gold-300 font-semibold font-mono" htmlFor="app-email">
                        Email Address *
                      </label>
                      <input
                        id="app-email"
                        type="email"
                        required
                        placeholder="julian@vance.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold-500/50 text-white rounded-sm px-3.5 py-2.5 text-xs focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-widest text-gold-300 font-semibold font-mono" htmlFor="app-phone">
                        Phone Number
                      </label>
                      <input
                        id="app-phone"
                        type="tel"
                        placeholder="(310) 555-8822"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold-500/50 text-white rounded-sm px-3.5 py-2.5 text-xs focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-widest text-gold-300 font-semibold font-mono" htmlFor="app-exp">
                        Gastronomy Experience
                      </label>
                      <select
                        id="app-exp"
                        value={formData.experience}
                        onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                        className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold-500/50 text-white rounded-sm px-3.5 py-2.5 text-xs focus:outline-none appearance-none"
                      >
                        <option value="1-2 years">1 - 2 Years in Fine Dining</option>
                        <option value="3-5 years">3 - 5 Years in Fine Dining</option>
                        <option value="5+ years">5+ Years in Michelin Kitchens</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-widest text-gold-300 font-semibold font-mono" htmlFor="app-resume">
                        Resume / Portfolio Link (Dropbox, drive, etc) *
                      </label>
                      <input
                        id="app-resume"
                        type="url"
                        required
                        placeholder="https://drive.google.com/.../my-cv.pdf"
                        value={formData.resumeLink}
                        onChange={(e) => setFormData({ ...formData, resumeLink: e.target.value })}
                        className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold-500/50 text-white rounded-sm px-3.5 py-2.5 text-xs focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-widest text-gold-300 font-semibold font-mono" htmlFor="app-cover">
                        Short Cover Statement
                      </label>
                      <textarea
                        id="app-cover"
                        rows={3}
                        placeholder="Why do you wish to join the Aurelius guild?"
                        value={formData.coverLetter}
                        onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                        className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold-500/50 text-white rounded-sm px-3.5 py-2.5 text-xs focus:outline-none resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-gold-500 hover:bg-gold-600 text-charcoal-950 font-bold text-[11px] tracking-widest uppercase py-3.5 transition-all duration-300 rounded-none cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <Send size={12} className="stroke-[2.5px]" />
                      <span>Transmit Dossier</span>
                    </button>

                  </form>
                )}

              </div>
            ) : (
              <div className="bg-charcoal-900/30 border border-charcoal-900 p-8 rounded-sm space-y-6 text-left sticky top-24">
                <div className="flex items-center gap-2 text-gold-500">
                  <Briefcase size={18} />
                  <span className="text-xs font-mono uppercase tracking-widest font-semibold">Join the Guild</span>
                </div>
                <h3 className="font-serif text-lg text-white font-bold">The Aurelius Talent Vault</h3>
                <p className="text-xs text-charcoal-400 leading-relaxed font-light">
                  Click on an active job posting on the left to begin compiling your dossier application details.
                </p>
                <p className="text-xs text-charcoal-400 leading-relaxed font-light">
                  Don't see your specific expertise? Submit your spontaneous dossier directly to <span className="text-white font-semibold font-mono">guild@aureliusfood.com</span>. We are always seeking passionate individuals.
                </p>
              </div>
            )}
          </div>

        </div>

      </div>
    </PageTransition>
  );
}
