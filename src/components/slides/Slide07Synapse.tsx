import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Video, Send, Phone } from 'lucide-react';
import { ASSETS, SYNAPSE_DATA } from '../../data/presentationData';
import { SafeImage } from '../shared/SafeImage';
import { StarSpark } from '../shared/BrandMotifs';

export const Slide07Synapse: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'proposal'>('overview');

  return (
    <section
      aria-label="Slide 6: Flagship Initiative Synapse"
      className="relative w-full h-full bg-[#16171B] text-white overflow-hidden flex flex-col justify-between px-8 lg:px-14 pt-7 pb-16 select-none"
    >
      <div className="absolute inset-0 editorial-grid-dark opacity-50 pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] w-full mx-auto flex-1 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
        {/* Left 4 Columns: Authentic SYNAPSE Poster */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-4 flex flex-col items-center justify-center"
        >
          <div className="relative w-full max-w-[360px] rounded-md overflow-hidden border-2 border-[#CDF22B] bg-[#16171B] shadow-2xl">
            <SafeImage
              src={ASSETS.synapsePoster}
              alt="SYNAPSE Transmitting Ideas Official Poster"
              className="w-full h-auto max-h-[520px] object-contain"
            />
          </div>
          <p className="mt-2.5 text-[11px] font-mono-tabular uppercase tracking-[0.16em] text-white/65 text-center">
            Shamsul Huda Students Union (SSU)
          </p>
        </motion.div>

        {/* Right 8 Columns: Flagship Breakdown & Interactive Panel Tabs */}
        <div className="lg:col-span-8 flex flex-col justify-center gap-4">
          {/* Header + Segmented View Control */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/15 pb-3.5">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono-tabular uppercase tracking-[0.18em] text-[#CDF22B] mb-1">
                <StarSpark className="w-4 h-4" />
                <span>06 / Flagship Initiative</span>
              </div>
              <div className="flex flex-wrap items-baseline gap-3">
                <h2 className="font-display font-extrabold uppercase text-[#CDF22B] leading-[0.88] tracking-[-0.02em] text-5xl lg:text-6xl">
                  {SYNAPSE_DATA.title}
                </h2>
                <span className="font-display font-bold uppercase text-2xl lg:text-3xl text-white tracking-wide">
                  {SYNAPSE_DATA.tagline}
                </span>
              </div>
              <p className="text-sm font-medium text-white/85 mt-1">
                {SYNAPSE_DATA.subtitle}
              </p>
            </div>

            {/* Interactive Tab Switcher (Allowed per Design System) */}
            <div className="inline-flex items-center p-1 bg-[#202227] border border-white/15 rounded-sm shrink-0">
              <button
                type="button"
                onClick={(e) => {
                  e.currentTarget.blur();
                  setActiveTab('overview');
                }}
                className={`px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'overview'
                    ? 'bg-[#1E45FB] text-white'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                Competition &amp; Prizes
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.currentTarget.blur();
                  setActiveTab('proposal');
                }}
                className={`px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'proposal'
                    ? 'bg-[#1E45FB] text-white'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                Evaluation Proposal
              </button>
            </div>
          </div>

          {activeTab === 'overview' ? (
            <div className="flex flex-col gap-4">
              {/* Prize Pool Row */}
              <div className="grid grid-cols-3 gap-3.5">
                {SYNAPSE_DATA.prizes.map((prize, idx) => (
                  <motion.div
                    key={prize.rank}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    className={`rounded-md p-4 border ${
                      idx === 0
                        ? 'bg-[#1E45FB] border-[#CDF22B]'
                        : 'bg-[#202227] border-white/15'
                    }`}
                  >
                    <span className="font-mono-tabular text-xs uppercase tracking-widest text-[#CDF22B] block">
                      {prize.rank} · {prize.place}
                    </span>
                    <span className="font-display font-extrabold text-4xl lg:text-5xl text-white mt-1 block font-mono-tabular">
                      {prize.amount}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Event Logistics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="bg-[#202227] border border-white/10 rounded-md p-4 space-y-2.5">
                  <div className="flex items-start gap-2.5 text-sm">
                    <Calendar className="w-4 h-4 text-[#CDF22B] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="text-[11px] font-mono-tabular uppercase text-white/55 block">
                        Event Date
                      </span>
                      <span className="font-semibold text-white">{SYNAPSE_DATA.date}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 text-sm">
                    <MapPin className="w-4 h-4 text-[#CDF22B] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="text-[11px] font-mono-tabular uppercase text-white/55 block">
                        Venue
                      </span>
                      <span className="font-semibold text-white">{SYNAPSE_DATA.venue}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-[#202227] border border-white/10 rounded-md p-4 space-y-2.5">
                  <div className="flex items-start gap-2.5 text-sm">
                    <Video className="w-4 h-4 text-[#CDF22B] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="text-[11px] font-mono-tabular uppercase text-white/55 block">
                        Entry Format
                      </span>
                      <span className="font-semibold text-white">{SYNAPSE_DATA.entryFormat}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 text-sm">
                    <Send className="w-4 h-4 text-[#CDF22B] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="text-[11px] font-mono-tabular uppercase text-white/55 block">
                        Video Submission · Deadline {SYNAPSE_DATA.submissionDeadline}
                      </span>
                      <span className="font-mono-tabular font-semibold text-[#CDF22B]">
                        {SYNAPSE_DATA.submissionChannel}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contacts Bar */}
              <div className="bg-[#CDF22B] text-[#16171B] rounded-md px-5 py-3 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Competition Desk:</span>
                  <span className="font-mono-tabular">{SYNAPSE_DATA.contacts.join(' · ')}</span>
                </div>
                <span className="text-xs font-bold uppercase tracking-wider">
                  Shamsul Huda Islamic Academy, Kuttikkattoor
                </span>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-3.5">
              <p className="text-sm text-white/85 leading-relaxed bg-[#202227] border border-white/10 rounded-md p-4">
                {SYNAPSE_DATA.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SYNAPSE_DATA.proposalFramework.map((step) => (
                  <div
                    key={step.label}
                    className="bg-[#202227] border border-white/15 rounded-md p-4 flex flex-col justify-between"
                  >
                    <span className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#CDF22B] mb-1.5">
                      {step.label}
                    </span>
                    <p className="text-xs lg:text-sm text-white/85 leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
