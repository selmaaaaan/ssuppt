import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Phone, ExternalLink } from 'lucide-react';
import { ASSETS, MANJADI_DATA } from '../../data/presentationData';
import { SafeImage } from '../shared/SafeImage';
import { StarSpark } from '../shared/BrandMotifs';

export const Slide06Manjadi: React.FC = () => {
  return (
    <section
      aria-label="Slide 5: Manjadi Summer Camp 2026"
      className="relative w-full h-full bg-[#1E45FB] text-white overflow-hidden flex flex-col justify-between px-8 lg:px-14 pt-7 pb-16 select-none"
    >
      <div className="absolute inset-0 editorial-grid-dark opacity-50 pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] w-full mx-auto flex-1 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
        {/* Left 4 Columns: Authentic Attached Manjadi Poster Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-4 flex flex-col items-center justify-center"
        >
          <div className="relative w-full max-w-[330px] rounded-md overflow-hidden border-2 border-[#CDF22B] bg-white shadow-2xl">
            <SafeImage
              src={ASSETS.manjadiPoster}
              alt="മഞ്ചാടി Summer Camp 2026 Official Poster"
              className="w-full h-auto max-h-[540px] object-contain"
              darkFallback={false}
            />
          </div>
          <p className="mt-2.5 text-[11px] font-mono-tabular uppercase tracking-[0.14em] text-[#CDF22B] text-center">
            {MANJADI_DATA.department}
          </p>
        </motion.div>

        {/* Right 8 Columns: Structured Bilingual Keynote Details */}
        <div className="lg:col-span-8 flex flex-col justify-center gap-4">
          {/* Header Block */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="border-b border-white/20 pb-3.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-1.5">
              <div className="flex items-center gap-2 text-xs font-mono-tabular uppercase tracking-[0.18em] text-[#CDF22B]">
                <StarSpark className="w-4 h-4" />
                <span>05 / Flagship Summer Camp</span>
              </div>
              <span className="font-mono-tabular text-xs uppercase tracking-wider text-white/90">
                Camp Fee: <strong className="text-[#CDF22B] text-sm">{MANJADI_DATA.fee}</strong>
              </span>
            </div>

            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h2 className="font-malayalam font-extrabold text-[#CDF22B] text-4xl lg:text-5xl leading-tight">
                {MANJADI_DATA.titleMl}
              </h2>
              <span className="font-display font-extrabold uppercase text-3xl lg:text-5xl tracking-tight text-white">
                {MANJADI_DATA.subtitleEn}
              </span>
            </div>

            <p className="font-malayalam text-sm lg:text-base font-semibold text-white/95 mt-1">
              {MANJADI_DATA.taglineMl} · {MANJADI_DATA.audienceMl}
            </p>
          </motion.div>

          {/* 8 Camp Highlights Grid */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono-tabular uppercase tracking-[0.16em] text-[#CDF22B]">
                Camp Highlights · 8 Core Modules
              </span>
              <span className="text-xs text-white/80 font-medium">
                {MANJADI_DATA.audienceEn}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {MANJADI_DATA.highlights.map((item, idx) => (
                <motion.div
                  key={item.en}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.08 + idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-[#16171B] border border-white/15 rounded-sm p-3 flex flex-col justify-between"
                >
                  <span className="font-mono-tabular text-[10px] text-[#CDF22B]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="mt-1">
                    <p className="font-malayalam font-bold text-sm text-white leading-snug">
                      {item.ml}
                    </p>
                    <p className="text-[11px] text-white/70 mt-0.5 leading-tight">
                      {item.en}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Logistics & Registration Strip */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#16171B] border border-[#CDF22B]/50 rounded-md p-4 grid grid-cols-1 sm:grid-cols-3 gap-4 items-center"
          >
            <div className="flex items-start gap-2.5">
              <Calendar className="w-4 h-4 text-[#CDF22B] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-xs">
                <span className="block text-white/60 uppercase font-mono-tabular text-[10px]">
                  Dates &amp; Target Group
                </span>
                <span className="font-semibold text-white block">{MANJADI_DATA.dates}</span>
                <span className="font-malayalam text-white/80 text-[11px]">{MANJADI_DATA.datesMl} · Boys (7–9)</span>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#CDF22B] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-xs">
                <span className="block text-white/60 uppercase font-mono-tabular text-[10px]">
                  Location
                </span>
                <span className="font-semibold text-white block leading-snug">
                  {MANJADI_DATA.venueEn}
                </span>
              </div>
            </div>

            <div className="flex flex-col items-start sm:items-end justify-center gap-2">
              <div className="flex items-center gap-1.5 text-[11px] font-mono-tabular text-white/90 whitespace-nowrap">
                <Phone className="w-3.5 h-3.5 text-[#CDF22B] shrink-0" aria-hidden="true" />
                <span>{MANJADI_DATA.contacts.join(' · ')}</span>
              </div>
              <a
                href={MANJADI_DATA.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#CDF22B] text-[#16171B] font-bold text-xs uppercase tracking-wider px-3.5 py-1.5 rounded-sm hover:bg-white transition-colors whitespace-nowrap"
              >
                <span>Registration Form</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
