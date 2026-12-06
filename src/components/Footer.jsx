import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { POLES } from '../data/agencyData';

export default function Footer() {
  return (
    <footer className="bg-[#05060a] text-[#f2efe8] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#ff6b4a] font-display font-extrabold text-sm text-white">
                AM
              </span>
              <span className="font-display text-xl font-extrabold tracking-tight">
                ARCANE MEDIA
              </span>
            </div>
            <p className="max-w-sm text-sm text-white/65 leading-relaxed">
              Studio créatif multi-pôles : communication d’entreprise, recrutement, couverture
              photo & vidéo d’événements et gestion complète de réseaux sociaux.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="font-mono-tech text-[11px] uppercase tracking-widest text-white/45">
              Nos Pôles
            </p>
            <ul className="space-y-2 text-sm">
              {POLES.map((pole) => (
                <li key={pole.id}>
                  <a
                    href="#poles"
                    className="text-white/80 hover:text-[#ff6b4a] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span className="font-mono-tech text-[11px] text-[#ff6b4a]">{pole.number}</span>
                    {pole.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="font-mono-tech text-[11px] uppercase tracking-widest text-white/45">
              Réseaux & Contact
            </p>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <a href="#contact" className="hover:text-[#ff6b4a] inline-flex items-center gap-1">
                  LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#ff6b4a] inline-flex items-center gap-1">
                  Instagram <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#ff6b4a] inline-flex items-center gap-1">
                  TikTok & YouTube <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Oversized Editorial Signature */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="font-display text-3xl sm:text-6xl font-extrabold tracking-tighter text-white/15 select-none leading-none">
            ARCANE MEDIA
          </div>
          <p className="font-mono-tech text-[11px] text-white/45">
            © {new Date().getFullYear()} Arcane Media — Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
