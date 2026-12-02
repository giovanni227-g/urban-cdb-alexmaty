import { useState, useCallback, useRef } from 'react'
import { useFadeUp } from '../hooks/useFadeUp'
import { BUSINESS, WA_LINK, MAPS_URL } from '../data/business'
import { trackWhatsAppClick, trackCallClick, trackDirectionsClick } from '../lib/analytics'
import Reveal from './Reveal'
import salon1 from '../assets/img/salon-1.jpg'
import salon1Sm from '../assets/img/salon-1-sm.jpg'
import salon2 from '../assets/img/salon-2.jpg'
import salon2Sm from '../assets/img/salon-2-sm.jpg'
import salon3 from '../assets/img/salon-3.jpg'
import salon3Sm from '../assets/img/salon-3-sm.jpg'
import salon4 from '../assets/img/salon-4.jpg'
import salon4Sm from '../assets/img/salon-4-sm.jpg'

const SALON_PHOTOS = [
  { src: salon1, srcSet: `${salon1Sm} 700w, ${salon1} 1200w`, alt: 'Postazioni del salone Alex & Maty a Pianura, Napoli, con specchi tondi retroilluminati' },
  { src: salon2, srcSet: `${salon2Sm} 700w, ${salon2} 1200w`, alt: 'Interno del salone Urban CDB Alex & Maty a Pianura, Napoli' },
  { src: salon3, srcSet: `${salon3Sm} 700w, ${salon3} 1200w`, alt: 'Area lavaggio e postazioni del salone Urban CDB Salon' },
  { src: salon4, srcSet: `${salon4Sm} 700w, ${salon4} 1200w`, alt: 'Dettaglio degli ambienti del salone Alex & Maty' },
]

const badges = ['Dal 2001', 'Parrucchiere', 'Estetica', 'Solarium']

const MapPinIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0" aria-hidden="true">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
  </svg>
)

const ChevronIcon = ({ dir }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4" aria-hidden="true">
    <path
      d={dir === 'left' ? 'M15 18l-6-6 6-6' : 'M9 18l6-6-6-6'}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

export default function ChiSiamoContatti() {
  const titleRef = useRef(null)
  useFadeUp(titleRef)

  const [photoIdx, setPhotoIdx] = useState(0)
  const touchStartX = useRef(0)
  const lastHoverTime = useRef(0)

  const nextPhoto = useCallback(() => {
    setPhotoIdx(i => (i + 1) % SALON_PHOTOS.length)
  }, [])

  const prevPhoto = useCallback(() => {
    setPhotoIdx(i => (i - 1 + SALON_PHOTOS.length) % SALON_PHOTOS.length)
  }, [])

  const handleMouseEnter = useCallback(() => {
    const now = Date.now()
    if (now - lastHoverTime.current < 400) return
    lastHoverTime.current = now
    nextPhoto()
  }, [nextPhoto])

  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      <div className="relative max-w-6xl mx-auto px-5">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">

          {/* Colonna sinistra: Chi siamo + Contatti */}
          <div>
            <p className="font-display text-white/50 text-xs tracking-[0.2em] uppercase mb-3">
              Il salone
            </p>
            <h2
              ref={titleRef}
              className="font-display font-bold uppercase text-4xl md:text-5xl text-white leading-none mb-4"
            >
              Chi siamo
            </h2>
            <div className="mb-8" />

            <p className="font-body text-neutral-300 text-base leading-relaxed mb-5">
              Alex &amp; Maty lavora nel quartiere Pianura di Napoli dal 2001: taglio, colore, trattamenti, estetica
              e solarium in un salone costruito intorno a cura, ascolto e risultato finale.
            </p>
            <p className="font-body text-neutral-400 text-sm leading-relaxed mb-8">
              Il tratto è urbano, ma il metodo resta artigianale: diagnosi prima del servizio,
              prodotti professionali Matrix e L&apos;Oréal, e una mano allenata su look da portare
              davvero tutti i giorni.
            </p>

            <div className="flex flex-wrap gap-y-3 mb-10">
              {badges.map((b, i) => (
                <Reveal
                  key={b}
                  as="span"
                  delay={i * 90}
                  y={12}
                  className="inline-block text-white/70 font-display uppercase tracking-widest text-xs border-b border-white/25 pb-0.5 mr-4"
                >
                  {b}
                </Reveal>
              ))}
            </div>

            <div className="border-l border-white/25 pl-5 mb-8">
                            <p className="font-display text-white uppercase tracking-widest text-sm mb-2">
                Prenoti, arrivi, ti siedi.
              </p>
              <p className="font-body text-neutral-400 text-sm leading-relaxed">
                Il salone è a Pianura, in Via Francesco Arnaldi 108/112. Per appuntamenti rapidi usa WhatsApp,
                per raggiungerci apri direttamente la mappa.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-6 pt-4">
              <Reveal delay={0} y={14}>
                <p className="font-display text-white text-[10px] tracking-widest uppercase mb-2">Telefono</p>
                <a href={`tel:${BUSINESS.phone}`} onClick={() => trackCallClick('contatti')} className="font-body text-neutral-300 hover:text-white text-sm transition-colors">
                  {BUSINESS.phoneDisplay}
                </a>
              </Reveal>
              <Reveal delay={80} y={14}>
                <p className="font-display text-white text-[10px] tracking-widest uppercase mb-2">WhatsApp</p>
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick('contatti')}
                  className="font-body text-neutral-300 hover:text-white text-sm transition-colors"
                >
                  338 287 3428
                </a>
              </Reveal>
              <Reveal delay={160} y={14}>
                <p className="font-display text-white text-[10px] tracking-widest uppercase mb-2">Indirizzo</p>
                <p className="font-body text-neutral-400 text-sm leading-relaxed">
                  Via F. Arnaldi 108/112<br />80126 Pianura, Napoli
                </p>
              </Reveal>
              <Reveal delay={240} y={14}>
                <p className="font-display text-white text-[10px] tracking-widest uppercase mb-2">Orari</p>
                <p className="font-body text-neutral-400 text-sm leading-relaxed">
                  Mar-Sab&nbsp;9:00-19:00<br />
                  <span className="text-neutral-400">Lun e Dom chiuso</span>
                </p>
              </Reveal>
            </div>
          </div>

          {/* Colonna destra: Gallery foto */}
          <div className="flex flex-col gap-4">
            <div
              className="relative overflow-hidden rounded-sm aspect-video cursor-pointer group"
              onMouseEnter={handleMouseEnter}
              onClick={nextPhoto}
              onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX }}
              onTouchEnd={(e) => {
                const diff = touchStartX.current - e.changedTouches[0].clientX
                if (Math.abs(diff) > 40) {
                  e.preventDefault()
                  if (diff > 0) nextPhoto(); else prevPhoto()
                }
              }}
            >
              {SALON_PHOTOS.map((photo, i) => (
                <img
                  key={photo.src}
                  src={photo.src}
                  srcSet={photo.srcSet}
                  sizes="(min-width: 1152px) 540px, (min-width: 768px) 46vw, 92vw"
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  width="1200"
                  height="900"
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                    i === photoIdx ? 'opacity-100 ken-burns' : 'opacity-0'
                  }`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
              <button
                onClick={(e) => { e.stopPropagation(); prevPhoto() }}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 flex items-center justify-center text-white opacity-50 hover:opacity-100 transition-opacity"
                aria-label="Foto precedente"
              >
                <ChevronIcon dir="left" />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); nextPhoto() }}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 flex items-center justify-center text-white opacity-50 hover:opacity-100 transition-opacity"
                aria-label="Foto successiva"
              >
                <ChevronIcon dir="right" />
              </button>
              <span className="absolute bottom-3 right-3 text-[10px] text-white/60 font-display tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none select-none">
                {photoIdx + 1}&nbsp;/&nbsp;{SALON_PHOTOS.length}
              </span>
            </div>

            <div className="flex items-center">
              {SALON_PHOTOS.map((_, i) => (
                // Area di tocco 24px attorno al pallino da 6px (WCAG 2.5.8)
                <button
                  key={i}
                  onClick={() => setPhotoIdx(i)}
                  className="group/dot flex h-6 min-w-6 items-center justify-center"
                  aria-label={`Vai alla foto ${i + 1}`}
                >
                  <span
                    className={`block rounded-full transition-all duration-300 ${
                      i === photoIdx
                        ? 'w-5 h-1.5 bg-white'
                        : 'w-1.5 h-1.5 bg-white/25 group-hover/dot:bg-white/50'
                    }`}
                  />
                </button>
              ))}
            </div>

            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackDirectionsClick('contatti')}
              className="inline-flex items-center gap-2.5 border border-white/15 text-neutral-300 hover:text-white font-body text-sm px-5 py-3 rounded transition-colors hover:bg-white/5 w-fit"
            >
              <span className="text-white/70"><MapPinIcon /></span>
              Apri in Google Maps
            </a>
          </div>
        </div>

      </div>
    </section>
  )
}
