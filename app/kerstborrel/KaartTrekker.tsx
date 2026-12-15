'use client';

import { useState, useEffect } from 'react';

interface Vlok {
  id: number;
  left: number;
  size: number;
  duur: number;
  vertraging: number;
}

const kaarten = [
  'In 2027 kies ik voluit voor wat mij écht energie geeft, zonder schuldgevoel.',
  'Mijn bedrijf is succesvol omdat ik trouw blijf aan wie ik ben.',
  'Ik vertrouw op mijn intuïtie. Zij leidt mij altijd naar de juiste plek.',
  'In 2027 neem ik ruimte in en sta ik volop in mijn kracht.',
  'Mijn unieke verhaal is mijn grootste troef als ondernemer.',
  'Ik verdien het om goed betaald te worden voor wat ik doe en wie ik ben.',
  'Rust is geen luxe. Het is de brandstof voor mijn succes.',
  'In 2027 laat ik los wat me niet meer dient en omarm ik wat wél klopt.',
  'Ik ben een magneet voor de juiste klanten, kansen en verbindingen.',
  'Mijn gevoeligheid is mijn superkracht, niet mijn zwakte.',
  'In 2027 durf ik groot te dromen en vol vertrouwen te starten.',
  'Samenwerking maakt mij sterker. Ik hoef het niet alleen te doen.',
  'Ik mag zichtbaar zijn. Mijn stem doet ertoe.',
  'In 2027 kies ik voor vreugde als mijn kompas.',
  'Mijn grenzen zijn mijn kracht. Ze beschermen wat kostbaar is.',
  'Ik geloof in het plan dat het leven voor mij in petto heeft.',
  'In 2027 bloei ik op mijn eigen manier, in mijn eigen tempo.',
  'Ik heb alles in huis wat ik nodig heb om te slagen.',
  'Verbinding gaat boven concurrentie. Samen komen we verder.',
  'In 2027 schrijf ik het mooiste hoofdstuk van mijn ondernemersverhaal.',
  'Ik durf nee te zeggen zodat ik voluit ja kan zeggen tegen wat écht telt.',
  'Mijn succes is geen toeval. Het vloeit voort uit wie ik ben.',
  'In 2027 sta ik open voor nieuwe wegen en onverwachte kansen.',
  'Ik creëer impact door authentiek te zijn, niet door perfect te zijn.',
  'Wat ik te bieden heb is het waard om te delen met de wereld.',
];

function getRandomIndex(huidig: number) {
  if (kaarten.length <= 1) return 0;
  let nieuw = Math.floor(Math.random() * kaarten.length);
  while (nieuw === huidig) nieuw = Math.floor(Math.random() * kaarten.length);
  return nieuw;
}

export default function KaartTrekker() {
  const [fase, setFase] = useState<'start' | 'flipt' | 'open' | 'terugflipt'>('start');
  const [index, setIndex] = useState(-1);
  const [vlokken, setVlokken] = useState<Vlok[]>([]);

  useEffect(() => {
    setVlokken(
      Array.from({ length: 55 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: Math.random() * 10 + 6,
        duur: Math.random() * 8 + 7,
        vertraging: Math.random() * 14,
      }))
    );
  }, []);

  function treKaart() {
    if (fase === 'start') {
      const nieuw = getRandomIndex(index);
      setIndex(nieuw);
      setFase('flipt');
      setTimeout(() => setFase('open'), 700);
    } else if (fase === 'open') {
      setFase('terugflipt');
      setTimeout(() => {
        const nieuw = getRandomIndex(index);
        setIndex(nieuw);
        setFase('flipt');
        setTimeout(() => setFase('open'), 700);
      }, 500);
    }
  }

  const isFlipped = fase === 'open';
  const isAnimating = fase === 'flipt' || fase === 'terugflipt';

  return (
    <>
    <style>{`
      @keyframes valtSneeuw {
        0%   { transform: translateY(-30px) translateX(0px);   opacity: 0; }
        5%   { opacity: 0.9; }
        25%  { transform: translateY(25vh)  translateX(22px);  }
        50%  { transform: translateY(50vh)  translateX(-18px); }
        75%  { transform: translateY(75vh)  translateX(16px);  }
        95%  { opacity: 0.75; }
        100% { transform: translateY(108vh) translateX(0px);   opacity: 0; }
      }
    `}</style>
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 9999, overflow: 'hidden' }}>
      {vlokken.map(v => (
        <span
          key={v.id}
          style={{
            position: 'absolute',
            top: 0,
            left: `${v.left}%`,
            fontSize: v.size,
            color: 'rgba(255,255,255,0.82)',
            animation: `valtSneeuw ${v.duur}s ${v.vertraging}s linear infinite`,
            userSelect: 'none',
            lineHeight: 1,
          }}
        >
          ❄
        </span>
      ))}
    </div>
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(160deg, #fae8e1 0%, #f5d5ca 50%, #fae8e1 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2.5rem 1rem 4rem',
        fontFamily: 'var(--font-hoofd)',
      }}
    >
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '2.5rem', maxWidth: '540px' }}>
        <p style={{
          fontFamily: 'var(--font-buydog)',
          fontSize: '1rem',
          color: 'var(--color-accent)',
          letterSpacing: '0.08em',
          marginBottom: '0.5rem',
        }}>
          Pure Business Trail · Kerstborrel 2026
        </p>
        <h1 style={{
          fontSize: 'clamp(1.8rem, 5vw, 2.4rem)',
          fontWeight: 700,
          color: 'var(--color-tekst)',
          lineHeight: 1.2,
          marginBottom: '0.75rem',
        }}>
          Fijn dat je er bent!
        </h1>
        <p style={{ color: 'var(--color-tekst)', opacity: 0.72, fontSize: '1rem', lineHeight: 1.6 }}>
          Speciaal voor jou: twee cadeautjes. Welke pak jij het eerste uit?
        </p>
      </div>

      {/* Twee opties naast elkaar */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6 w-full" style={{ maxWidth: 700 }}>

        {/* ── LINKS: Affirmatiekaart ── */}
        <div className="flex flex-col items-center flex-1 w-full" style={{ gap: '1.25rem' }}>
          <p style={{
            fontFamily: 'var(--font-buydog)',
            fontSize: '1rem',
            color: 'var(--color-primair)',
            letterSpacing: '0.05em',
            textAlign: 'center',
          }}>
            Jouw kaart voor 2027
          </p>

          {/* Kaartstapel */}
          <div style={{ position: 'relative' }}>
            {fase === 'start' && (
              <>
                <div style={{
                  position: 'absolute',
                  width: 200, height: 310,
                  background: 'var(--color-primair)',
                  borderRadius: 14,
                  opacity: 0.22,
                  transform: 'rotate(6deg) translate(10px, 6px)',
                }} />
                <div style={{
                  position: 'absolute',
                  width: 200, height: 310,
                  background: 'var(--color-primair)',
                  borderRadius: 14,
                  opacity: 0.38,
                  transform: 'rotate(3deg) translate(5px, 3px)',
                }} />
              </>
            )}

            <div
              style={{
                width: 200, height: 310,
                perspective: '1000px',
                cursor: isAnimating ? 'default' : 'pointer',
              }}
              onClick={isAnimating ? undefined : treKaart}
              role="button"
              aria-label="Trek een kaart"
            >
              <div style={{
                width: '100%', height: '100%',
                position: 'relative',
                transformStyle: 'preserve-3d',
                transition: 'transform 0.65s cubic-bezier(0.4, 0, 0.2, 1)',
                transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
              }}>

                {/* Achterkant */}
                <div style={{
                  position: 'absolute', inset: 0,
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  background: 'var(--color-primair)',
                  borderRadius: 14,
                  display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center',
                  boxShadow: '0 10px 32px rgba(193,96,82,0.28)',
                  border: '3px solid rgba(255,255,255,0.15)',
                }}>
                  <div style={{
                    width: 144, height: 236,
                    border: '2px solid rgba(255,255,255,0.3)',
                    borderRadius: 8,
                    display: 'flex', flexDirection: 'column',
                    alignItems: 'center', justifyContent: 'center',
                    gap: '0.6rem',
                  }}>
                    <svg width="26" height="26" viewBox="0 0 24 24">
                      <polygon points="12,2 14.4,8.8 21.5,8.9 15.8,13.2 17.9,20.1 12,16 6.1,20.1 8.2,13.2 2.5,8.9 9.7,8.8" fill="rgba(255,255,255,0.9)" />
                    </svg>
                    <span style={{
                      fontFamily: 'var(--font-buydog)',
                      fontSize: '3rem',
                      color: 'rgba(255,255,255,0.9)',
                      lineHeight: 1,
                    }}>2027</span>
                    <div style={{ width: 36, height: 1, background: 'rgba(255,255,255,0.4)' }} />
                    <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.6)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Momtrail</span>
                  </div>
                </div>

                {/* Voorkant */}
                <div style={{
                  position: 'absolute', inset: 0,
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                  background: '#fff9f7',
                  borderRadius: 14,
                  display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'space-between',
                  padding: '1.25rem 1rem',
                  boxShadow: '0 10px 32px rgba(193,96,82,0.22)',
                  border: '3px solid var(--color-accent)',
                }}>
                  <div style={{ width: 28, height: 3, background: 'var(--color-accent)', borderRadius: 2 }} />
                  <svg width="34" height="38" viewBox="0 0 40 42" style={{ marginTop: '0.2rem' }}>
                    <polygon points="20,0 20.9,2.7 23.8,2.8 21.5,4.5 22.4,7.2 20,5.6 17.7,7.2 18.5,4.5 16.2,2.8 19.1,2.7" fill="var(--color-accent)" />
                    <polygon points="20,5 28,17 12,17" fill="var(--color-primair)" opacity="0.7" />
                    <polygon points="20,11 31,25 9,25" fill="var(--color-primair)" opacity="0.82" />
                    <polygon points="20,17 34,33 6,33" fill="var(--color-primair)" opacity="0.9" />
                    <rect x="17.5" y="33" width="5" height="7" rx="1" fill="var(--color-tekst)" opacity="0.35" />
                  </svg>
                  <p style={{
                    color: 'var(--color-tekst)',
                    fontSize: '0.9rem',
                    lineHeight: 1.6,
                    textAlign: 'center',
                    fontWeight: 500,
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    padding: '0.5rem 0',
                  }}>
                    {index >= 0 ? kaarten[index] : ''}
                  </p>
                  <p style={{ fontSize: '0.55rem', color: 'var(--color-accent)', letterSpacing: '0.1em', textTransform: 'uppercase', textAlign: 'center' }}>
                    Pure Business Trail · 2026
                  </p>
                </div>

              </div>
            </div>
          </div>

          <button
            onClick={isAnimating ? undefined : treKaart}
            disabled={isAnimating}
            style={{
              padding: '0.75rem 1.75rem',
              background: isAnimating ? 'var(--color-accent)' : 'var(--color-primair)',
              color: '#fff',
              border: 'none',
              borderRadius: 50,
              fontSize: '0.9rem',
              fontFamily: 'var(--font-hoofd)',
              fontWeight: 600,
              cursor: isAnimating ? 'default' : 'pointer',
              transition: 'background 0.2s, transform 0.1s',
              boxShadow: '0 4px 14px rgba(193,96,82,0.28)',
            }}
            onMouseEnter={e => { if (!isAnimating) (e.target as HTMLElement).style.transform = 'scale(1.04)'; }}
            onMouseLeave={e => { (e.target as HTMLElement).style.transform = 'scale(1)'; }}
          >
            {fase === 'open' ? 'Trek een nieuwe kaart' : 'Trek mijn kaart'}
          </button>
        </div>

        {/* ── SCHEIDING: of ── */}
        <div className="flex md:flex-col flex-row items-center" style={{ gap: '0.5rem', padding: '0 0.25rem' }}>
          <div className="md:w-px md:h-20 h-px w-12" style={{ background: 'var(--color-accent)', opacity: 0.35 }} />
          <span style={{ fontFamily: 'var(--font-buydog)', color: 'var(--color-accent)', fontSize: '1rem', whiteSpace: 'nowrap' }}>of</span>
          <div className="md:w-px md:h-20 h-px w-12" style={{ background: 'var(--color-accent)', opacity: 0.35 }} />
        </div>

        {/* ── RECHTS: Cadeau ── */}
        <div className="flex flex-col items-center flex-1 w-full" style={{ gap: '1.25rem' }}>
          <p style={{
            fontFamily: 'var(--font-buydog)',
            fontSize: '1rem',
            color: 'var(--color-primair)',
            letterSpacing: '0.05em',
            textAlign: 'center',
          }}>
            Een cadeau van mij
          </p>

          {/* Cadeaudoos */}
          <div style={{
            width: 200,
            background: '#fff9f7',
            borderRadius: 14,
            border: '3px solid var(--color-accent)',
            boxShadow: '0 10px 32px rgba(193,96,82,0.18)',
            overflow: 'hidden',
            position: 'relative',
          }}>
            {/* Lint horizontaal */}
            <div style={{
              position: 'absolute', top: 56, left: 0, right: 0,
              height: 3, background: 'var(--color-accent)', opacity: 0.5,
            }} />
            {/* Strik */}
            <div style={{
              position: 'absolute', top: 46, left: '50%',
              transform: 'translate(-50%, 0)',
              width: 20, height: 20,
              borderRadius: '50%',
              background: 'var(--color-primair)',
              border: '3px solid #fff9f7',
              zIndex: 1,
            }} />

            {/* Deksel */}
            <div style={{
              height: 60,
              background: 'var(--color-primair)',
              opacity: 0.85,
            }} />

            {/* Inhoud */}
            <div style={{ padding: '1.25rem 1rem 1.5rem', textAlign: 'center' }}>
              <p style={{
                fontSize: '0.75rem',
                color: 'var(--color-accent)',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                marginBottom: '0.4rem',
              }}>gratis</p>
              <h2 style={{
                fontSize: '1.1rem',
                fontWeight: 700,
                color: 'var(--color-tekst)',
                lineHeight: 1.3,
                marginBottom: '0.75rem',
              }}>
                Ons avondboekje
              </h2>
              <p style={{
                fontSize: '0.82rem',
                color: 'var(--color-tekst)',
                opacity: 0.75,
                lineHeight: 1.6,
                marginBottom: '1.25rem',
              }}>
                Printbaar bedtijdboekje voor jou en je kind van 4–9 jaar. Elke avond één A4 met een ademoefening, droomreis en slaap-yoga. Even echt samen zijn.
              </p>
              <a
                href="https://momtrail.kennis.shop/pay/gratis-ons-avondboekje"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-block',
                  padding: '0.7rem 1.4rem',
                  background: 'var(--color-primair)',
                  color: '#fff',
                  borderRadius: 50,
                  fontSize: '0.85rem',
                  fontFamily: 'var(--font-hoofd)',
                  fontWeight: 600,
                  textDecoration: 'none',
                  boxShadow: '0 4px 14px rgba(193,96,82,0.25)',
                }}
              >
                Haal gratis op
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* ── Jouw Kompas voor 2027 ── */}
      <div style={{
        marginTop: '3rem',
        maxWidth: 520,
        width: '100%',
        background: 'var(--color-primair)',
        borderRadius: 20,
        padding: '2rem 1.75rem',
        textAlign: 'center',
        boxShadow: '0 10px 32px rgba(193,96,82,0.28)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <svg style={{ position: 'absolute', top: -20, right: -20, opacity: 0.08 }} width="130" height="130" viewBox="0 0 24 24">
          <polygon points="12,2 14.4,8.8 21.5,8.9 15.8,13.2 17.9,20.1 12,16 6.1,20.1 8.2,13.2 2.5,8.9 9.7,8.8" fill="white" />
        </svg>
        <p style={{
          fontFamily: 'var(--font-buydog)',
          fontSize: '0.85rem',
          color: 'rgba(255,255,255,0.7)',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          marginBottom: '0.5rem',
        }}>
          speciaal aanbod voor jou als deelnemer
        </p>
        <h2 style={{
          fontSize: '1.4rem',
          fontWeight: 700,
          color: '#fff',
          lineHeight: 1.25,
          marginBottom: '0.75rem',
        }}>
          Jouw Kompas voor 2027
        </h2>
        <p style={{
          fontSize: '0.95rem',
          color: 'rgba(255,255,255,0.85)',
          lineHeight: 1.65,
          maxWidth: 380,
          margin: '0 auto 1.5rem',
        }}>
          Persoonlijke sessie op afstand met de biotensor: drie kaartjes voor 2027 en één belemmerende overtuiging rond ondernemen, teruggekoppeld via WhatsApp.
        </p>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
          <span style={{ fontFamily: 'var(--font-buydog)', fontSize: '1.6rem', color: '#fff' }}>
            € 37
          </span>
          <a
            href="https://momtrail.kennis.shop/pay/jouw-kompas-voor-2027"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-block',
              padding: '0.8rem 1.75rem',
              background: '#fff',
              color: 'var(--color-primair)',
              borderRadius: 50,
              fontSize: '0.95rem',
              fontFamily: 'var(--font-hoofd)',
              fontWeight: 700,
              textDecoration: 'none',
              boxShadow: '0 4px 14px rgba(0,0,0,0.12)',
            }}
          >
            Ja, ik wil mijn kompas
          </a>
        </div>
      </div>

      {/* Voetnoot */}
      <p style={{
        marginTop: '2.5rem',
        fontSize: '0.78rem',
        color: 'var(--color-tekst)',
        opacity: 0.4,
        textAlign: 'center',
      }}>
        Met liefde gemaakt door Marleen · Momtrail
      </p>
    </div>
    </>
  );
}
