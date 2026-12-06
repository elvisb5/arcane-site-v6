import React, { useEffect, useState } from 'react';
import { Check, CheckCircle2, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { POLES } from '../data/agencyData';

const TIMELINES = ['Urgent (< 2 semaines)', 'Ce mois-ci', 'Trimestre à venir', 'Accompagnement annuel'];

export default function ContactSection({ preselectedPoleId }) {
  const [selectedPoles, setSelectedPoles] = useState(['communication']);
  const [timeline, setTimeline] = useState(TIMELINES[1]);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedPoleId) {
      setSelectedPoles((prev) =>
        prev.includes(preselectedPoleId) ? prev : [...prev, preselectedPoleId]
      );
      setSubmitted(false);
    }
  }, [preselectedPoleId]);

  const togglePole = (poleId) => {
    setSelectedPoles((prev) => {
      if (prev.includes(poleId)) {
        return prev.length > 1 ? prev.filter((id) => id !== poleId) : prev;
      }
      return [...prev, poleId];
    });
  };

  const selectedPoleNames = POLES.filter((p) => selectedPoles.includes(p.id))
    .map((p) => p.title)
    .join(', ');

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleCopyBrief = () => {
    const brief = [
      `Demande Arcane Media`,
      `Nom : ${formData.name}`,
      `Entreprise : ${formData.company || 'Non précisée'}`,
      `Email : ${formData.email}`,
      `Téléphone : ${formData.phone || 'Non précisé'}`,
      `Pôles sélectionnés : ${selectedPoleNames}`,
      `Horizon : ${timeline}`,
      `Message : ${formData.message}`,
    ].join('\n');

    navigator.clipboard?.writeText(brief);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Studio Info */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div>
              <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.2em] text-[#ff6b4a]">
                // LANCER UN PROJET
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#05060a] leading-[1.06]">
                Parlons de vos{' '}
                <span className="font-editorial italic font-normal text-[#ff6b4a]">
                  prochains objectifs.
                </span>
              </h2>
              <p className="mt-4 text-base text-[#05060a]/75 leading-relaxed">
                Sélectionnez un ou plusieurs pôles selon vos besoins. Nous vous répondons sous 24h
                ouvrées avec une proposition structurée et chiffrée.
              </p>
            </div>

            <div className="space-y-4 rounded-3xl border border-[#05060a]/12 bg-white p-6">
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f2efe8] text-[#05060a]">
                  <Mail className="w-4 h-4" />
                </span>
                <div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#9d9bb8] block">
                    Email direct
                  </span>
                  <a
                    href="mailto:arcanesmedia@gmail.com"
                    className="text-sm font-semibold text-[#05060a] hover:text-[#ff6b4a]"
                  >
                    arcanesmedia@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f2efe8] text-[#05060a]">
                  <Phone className="w-4 h-4" />
                </span>
                <div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#9d9bb8] block">
                    Téléphone studio
                  </span>
                  <a href="tel:+22673774381" className="text-sm font-semibold text-[#05060a] hover:text-[#ff6b4a]">+226 73 77 43 81</a>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f2efe8] text-[#05060a]">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#9d9bb8] block">
                    Intervention
                  </span>
                  <a
                    href="https://maps.app.goo.gl/HVSNk9dWTYEUafCt9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-[#05060a] hover:text-[#ff6b4a]"
                  >
                    Voir notre localisation sur Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#05060a]/15 bg-white p-6 sm:p-10 shadow-sm">
              {submitted ? (
                <div className="py-6 space-y-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ff6b4a]/12 text-[#ff6b4a]">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <span className="font-mono-tech text-xs uppercase tracking-widest text-[#ff6b4a]">
                      BRIEF ENREGISTRÉ
                    </span>
                    <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#05060a]">
                      Merci {formData.name || 'à vous'}, votre demande est prête !
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-[#05060a]/70">
                      Pôles concernés :{' '}
                      <strong className="text-[#05060a]">{selectedPoleNames}</strong> • Horizon :{' '}
                      <strong className="text-[#05060a]">{timeline}</strong>.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center gap-2 rounded-full border border-[#05060a]/20 px-5 py-2.5 text-sm font-semibold text-[#05060a] hover:border-[#05060a] cursor-pointer"
                    >
                      {copied ? <Check className="w-4 h-4 text-[#ff6b4a]" /> : <Copy className="w-4 h-4" />}
                      {copied ? 'Brief copié' : 'Copier le récapitulatif'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="rounded-full bg-[#05060a] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#ff6b4a] transition-colors cursor-pointer"
                    >
                      Modifier ma demande
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Pole multi-select */}
                  <div>
                    <label className="font-mono-tech text-[11px] font-bold uppercase tracking-widest text-[#9d9bb8] block mb-3">
                      1. Quels pôles souhaitez-vous activer ?
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {POLES.map((pole) => {
                        const checked = selectedPoles.includes(pole.id);
                        return (
                          <button
                            key={pole.id}
                            type="button"
                            onClick={() => togglePole(pole.id)}
                            className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-all cursor-pointer ${
                              checked
                                ? 'border-[#05060a] bg-[#05060a] text-white'
                                : 'border-[#05060a]/15 bg-[#f2efe8]/60 text-[#05060a] hover:border-[#05060a]/40'
                            }`}
                          >
                            <span>
                              <span className="font-mono-tech text-xs opacity-70 mr-2">
                                {pole.number}
                              </span>
                              {pole.shortTitle}
                            </span>
                            <span
                              className={`flex h-5 w-5 items-center justify-center rounded-full ${
                                checked ? 'bg-[#ff6b4a] text-white' : 'border border-[#05060a]/20'
                              }`}
                            >
                              {checked && <Check className="w-3 h-3 stroke-[3]" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Timeline */}
                  <div>
                    <label className="font-mono-tech text-[11px] font-bold uppercase tracking-widest text-[#9d9bb8] block mb-3">
                      2. Horizon de lancement
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {TIMELINES.map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setTimeline(item)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
                            timeline === item
                              ? 'border-[#ff6b4a] bg-[#ff6b4a]/10 text-[#ff6b4a]'
                              : 'border-[#05060a]/15 text-[#05060a]/75 hover:border-[#05060a]/40'
                          }`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Contact Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-xs font-semibold text-[#05060a] mb-1.5">
                        Nom complet *
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Camille Laurent"
                        className="w-full rounded-xl border border-[#05060a]/15 bg-[#f2efe8]/50 px-4 py-3 text-sm text-[#05060a] placeholder:text-[#9d9bb8]/60 focus:border-[#ff6b4a] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="company" className="block text-xs font-semibold text-[#05060a] mb-1.5">
                        Entreprise / Organisation
                      </label>
                      <input
                        id="company"
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Votre entreprise"
                        className="w-full rounded-xl border border-[#05060a]/15 bg-[#f2efe8]/50 px-4 py-3 text-sm text-[#05060a] placeholder:text-[#9d9bb8]/60 focus:border-[#ff6b4a] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-[#05060a] mb-1.5">
                        Email professionnel *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="camille@entreprise.fr"
                        className="w-full rounded-xl border border-[#05060a]/15 bg-[#f2efe8]/50 px-4 py-3 text-sm text-[#05060a] placeholder:text-[#9d9bb8]/60 focus:border-[#ff6b4a] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-xs font-semibold text-[#05060a] mb-1.5">
                        Téléphone
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="06 00 00 00 00"
                        className="w-full rounded-xl border border-[#05060a]/15 bg-[#f2efe8]/50 px-4 py-3 text-sm text-[#05060a] placeholder:text-[#9d9bb8]/60 focus:border-[#ff6b4a] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold text-[#05060a] mb-1.5">
                      Décrivez votre besoin *
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Ex : Nous préparons un lancement produit le mois prochain, souhaitons une couverture photo/vidéo + reprise de nos comptes Instagram & LinkedIn..."
                      className="w-full rounded-xl border border-[#05060a]/15 bg-[#f2efe8]/50 px-4 py-3 text-sm text-[#05060a] placeholder:text-[#9d9bb8]/60 focus:border-[#ff6b4a] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#ff6b4a] px-7 py-4 text-sm sm:text-base font-bold text-white hover:bg-[#e5502f] transition-colors cursor-pointer"
                  >
                    Envoyer ma demande de devis
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
