import { lazy, Suspense, useEffect, useState, type FormEvent } from 'react';
import { PRODUCTS, PROCESS_STEPS } from './data';

const Game = lazy(() => import('./Game'));
const NAV = [
  { label: 'THE WORLD', href: '#world' },
  { label: 'MISSIONS', href: '#missions' },
  { label: 'THE CREATOR', href: '#creator' },
  { label: 'CONTACT', href: '#contact' },
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover:translate-x-1">{diagonal ? '↗' : '→'}</span>;
}

export default function App() {
  const [playing, setPlaying] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState(0);
  const [shotIdx, setShotIdx] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [formError, setFormError] = useState('');

  const activeProduct = PRODUCTS[selected];
  const activeShots = activeProduct.shots;
  const activeShot = activeShots?.[shotIdx];
  const missionCount = String(PRODUCTS.length).padStart(2, '0');

  useEffect(() => {
    setShotIdx(0);
    setLightbox(false);
  }, [selected]);

  useEffect(() => {
    document.body.style.overflow = playing || lightbox ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [playing, lightbox]);

  useEffect(() => {
    if (!lightbox || !activeShots?.length) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(false);
      else if (e.key === 'ArrowRight') setShotIdx(i => (i + 1) % activeShots.length);
      else if (e.key === 'ArrowLeft') setShotIdx(i => (i - 1 + activeShots.length) % activeShots.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox, activeShots]);

  const sendBrief = (event: FormEvent) => {
    event.preventDefault();
    if (!form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || form.message.trim().length < 10) {
      setFormError('Enter your name, a valid email, and a message of at least 10 characters.');
      return;
    }
    setFormError('');
    const subject = encodeURIComponent(`Project inquiry from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:hello@oladevx.com?subject=${subject}&body=${body}`;
  };

  return <main className="min-h-screen bg-[#0a1017] text-[#f8f0e7]">
    <header className="absolute inset-x-0 top-0 z-40 border-b border-white/15 bg-[#081018]/30 backdrop-blur-[12px]">
      <div className="mx-auto flex h-[78px] max-w-[1536px] items-center justify-between px-5 sm:px-10 lg:px-16">
        <a href="#top" className="font-display text-[28px] font-black italic tracking-[-.035em] text-white sm:text-[32px]" onClick={() => setMenuOpen(false)}>OLADEVX<span className="text-[#fc8c78]">.</span><span className="ml-2 align-middle font-mono text-[9px] font-normal not-italic tracking-[.2em] text-white/45">CITY</span></a>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
          {NAV.map(item => <a key={item.href} href={item.href} className="nav-link font-mono text-[10px] font-bold tracking-[.16em] text-white/75 hover:text-white">{item.label}</a>)}
        </nav>
        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 font-mono text-[9px] tracking-[.16em] text-white/65 md:flex"><span className="h-[6px] w-[6px] animate-pulse rounded-full bg-[#f38c7e]"/> ONLINE WORLD</span>
          <button onClick={() => setPlaying(true)} className="hidden border border-white/60 px-5 py-2 font-display text-[15px] font-extrabold tracking-[.1em] transition-colors hover:bg-white hover:text-[#101820] sm:block">PLAY NOW ↗</button>
          <button onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] border border-white/40 lg:hidden"><span className="h-[2px] w-5 bg-white"/><span className="h-[2px] w-5 bg-white"/></button>
        </div>
      </div>
      {menuOpen && <nav className="glass border-t border-white/15 px-6 py-6 lg:hidden" aria-label="Mobile navigation">{NAV.map(item => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="block border-b border-white/10 py-3 font-display text-2xl font-extrabold tracking-wider">{item.label}</a>)}<button onClick={() => {setMenuOpen(false);setPlaying(true);}} className="mt-5 w-full bg-[#f9a188] py-3 font-display text-xl font-black text-[#111820]">PLAY THE GAME ↗</button></nav>}
    </header>

    <section id="top" className="grain relative flex min-h-[740px] flex-col justify-end overflow-hidden bg-[#182734] sm:min-h-[760px] lg:h-screen lg:min-h-[700px]">
      <img src="/images/hero-city.jpg" alt="Black muscle car on a sunset boulevard in the fictional Oladevx City" className="absolute inset-0 h-full w-full object-cover object-[55%_center]" fetchPriority="high" />
      <div className="hero-vignette absolute inset-0" />
      <div className="relative z-10 mx-auto w-full max-w-[1536px] px-5 pb-16 pt-36 sm:px-10 sm:pb-20 lg:px-16 lg:pb-24">
        <div className="fade-up mb-5 flex items-center gap-3 font-mono text-[10px] font-bold tracking-[.22em] text-[#ffae94] sm:text-xs"><span className="h-[2px] w-8 bg-[#ffae94]"/> WELCOME TO OLADEVX CITY</div>
        <h1 className="title-shadow fade-up font-display text-[clamp(5.8rem,15vw,16rem)] font-black italic uppercase leading-[.72] tracking-[-.055em] text-white" style={{animationDelay:'.1s'}}>OLADEVX<span className="text-[#fa9a81]">.</span></h1>
        <div className="fade-up mt-6 max-w-[600px] border-l-[3px] border-[#ff997e] pl-5 sm:mt-10" style={{animationDelay:'.22s'}}>
          <p className="font-display text-[clamp(1.8rem,3.6vw,3.75rem)] font-bold uppercase leading-[.94] tracking-[.025em]">IDEAS TO IMPACT.<br/><span className="gradient-text">POWERED BY TECH.</span></p>
          <p className="font-body mt-4 max-w-[490px] text-[13px] leading-relaxed text-white/80 sm:text-[15px]">A playable world built around real products. Get behind the wheel and discover what Olamide Emmanuel Stephen builds, or explore at your own pace.</p>
        </div>
        <div className="fade-up mt-8 flex flex-wrap items-center gap-4" style={{animationDelay:'.32s'}}><button onClick={() => setPlaying(true)} className="game-button group flex items-center gap-4">START THE GAME <Arrow diagonal/></button><a href="#world" className="game-button-outline group flex items-center gap-4">EXPLORE THE WORLD <Arrow/></a></div>
      </div>
      <div className="absolute bottom-5 left-5 z-10 hidden items-center gap-3 font-mono text-[10px] tracking-[.2em] text-white/60 sm:left-10 sm:flex lg:left-16"><span className="h-2 w-2 rounded-full bg-[#f9937e]"/> LOS PALMAS, OLADEVX CITY <span className="ml-4 text-white/30">26° C · SUNSET</span></div>
      <div className="absolute bottom-5 right-5 z-10 hidden font-mono text-[10px] tracking-[.2em] text-white/55 sm:right-10 sm:block lg:right-16">SCROLL TO EXPLORE ↓</div>
    </section>

    <section id="world" className="relative overflow-hidden border-t border-[#e7a185]/25 bg-[#0b1119]">
      <div className="section-image absolute inset-0"><img src="/images/city-night.jpg" alt="The fictional city at night with illuminated coastal roads" loading="lazy" className="h-full w-full object-cover object-center opacity-70"/></div>
      <div className="relative z-10 mx-auto grid min-h-[570px] max-w-[1536px] items-center gap-10 px-5 py-24 sm:px-10 lg:grid-cols-[1fr_.55fr] lg:px-16">
        <div><p className="font-mono text-[11px] font-bold tracking-[.3em] text-[#f49a83]">01 / THE WORLD</p><h2 className="mt-5 font-display text-[clamp(4rem,8vw,8.5rem)] font-black uppercase leading-[.78] tracking-[-.03em]">EVERY CITY<br/>HAS A <span className="outlined">STORY.</span></h2><p className="font-body mt-8 max-w-lg text-[15px] leading-[1.8] text-white/67">This one is built on problems worth solving. From classrooms and clinics to property teams and creators, every district represents a real challenge and the product built to meet it.</p><button onClick={() => setPlaying(true)} className="group mt-8 flex items-center gap-3 border-b border-[#f59a83] pb-2 font-mono text-[11px] font-bold tracking-[.17em] text-[#f59a83]">TAKE THE WHEEL <Arrow diagonal/></button></div>
        <div className="grid grid-cols-2 gap-px border border-white/15 bg-white/15 self-end lg:mb-5"><div className="bg-[#0d1720]/90 p-5 sm:p-7"><p className="font-display text-5xl font-black text-white sm:text-7xl">{missionCount}</p><p className="font-mono text-[9px] tracking-[.18em] text-[#f5a28a]">PRODUCT MISSIONS</p></div><div className="bg-[#0d1720]/90 p-5 sm:p-7"><p className="font-display text-5xl font-black text-white sm:text-7xl">04</p><p className="font-mono text-[9px] tracking-[.18em] text-[#f5a28a]">CLIENT PLATFORMS</p></div></div>
      </div>
    </section>

    <section id="missions" className="scroll-mt-12 bg-[#101821] py-20 sm:py-28">
      <div className="mx-auto max-w-[1536px] px-5 sm:px-10 lg:px-16">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/20 pb-8"><div><p className="font-mono text-[11px] font-bold tracking-[.3em] text-[#f49a83]">02 / THE MISSIONS</p><h2 className="mt-4 font-display text-[clamp(4rem,8vw,8rem)] font-black uppercase leading-[.8] tracking-[-.03em]">PICK YOUR <span className="gradient-text">MISSION.</span></h2></div><p className="font-body max-w-[270px] text-sm leading-relaxed text-white/55">Six real products. Six problems worth solving. Select a mission to view the intel.</p></div>
        <div className="grid gap-0 lg:grid-cols-[.85fr_1.15fr]">
          <div className="border-b border-white/20 lg:border-b-0 lg:border-r">{PRODUCTS.map((p,i)=><button key={p.name} onClick={()=>setSelected(i)} className={`mission-row flex w-full items-center gap-5 border-b border-white/15 px-2 py-5 text-left sm:px-5 sm:py-6 ${selected===i?'bg-[#f28e79]/10':''}`}><span className={`font-mono text-[11px] ${selected===i?'text-[#ffad92]':'text-white/35'}`}>{String(i+1).padStart(2,'0')}</span><span className="min-w-0 flex-1"><span className={`block font-display text-[23px] font-extrabold uppercase leading-none sm:text-[32px] ${selected===i?'text-white':'text-white/55'}`}>{p.name}</span><span className="mt-1.5 block truncate font-mono text-[9px] tracking-[.15em] text-white/40">{p.sector.toUpperCase()}</span></span><span className={`text-xl ${selected===i?'text-[#ffab91]':'text-white/25'}`}>↗</span></button>)}</div>
          {activeShots?.length && activeShot ? (
            <div key={selected} className="fade-in relative flex min-h-[520px] flex-col justify-between overflow-hidden bg-[#13202a] p-5 sm:min-h-[600px] sm:p-8 lg:p-10">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(184,137,74,0.16),transparent_60%)]" />
              <div className="relative z-10">
                <div className="overflow-hidden border border-white/20 bg-[#0b1119] shadow-[0_24px_60px_rgba(0,0,0,.55)]">
                  <div className="flex items-center justify-between gap-3 border-b border-white/15 bg-[#0e1720] px-3 py-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="flex shrink-0 gap-1.5" aria-hidden="true"><span className="h-2.5 w-2.5 rounded-full bg-[#e86665]/80"/><span className="h-2.5 w-2.5 rounded-full bg-[#d9962e]/80"/><span className="h-2.5 w-2.5 rounded-full bg-[#3f8a63]/80"/></span>
                      <span className="truncate font-mono text-[9px] tracking-[.12em] text-white/55">{activeProduct.liveLabel ?? activeProduct.name.toLowerCase()}</span>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <span className="font-mono text-[9px] tracking-[.14em] text-[#ffb09a]">{String(shotIdx+1).padStart(2,'0')} / {String(activeShots.length).padStart(2,'0')}</span>
                      <button type="button" onClick={()=>setShotIdx(i=>(i-1+activeShots.length)%activeShots.length)} aria-label="Previous screenshot" className="flex h-6 w-6 items-center justify-center border border-white/20 font-mono text-[11px] text-white/75 transition-colors hover:border-white hover:bg-white/10 hover:text-white">‹</button>
                      <button type="button" onClick={()=>setShotIdx(i=>(i+1)%activeShots.length)} aria-label="Next screenshot" className="flex h-6 w-6 items-center justify-center border border-white/20 font-mono text-[11px] text-white/75 transition-colors hover:border-white hover:bg-white/10 hover:text-white">›</button>
                      <button type="button" onClick={()=>setLightbox(true)} aria-label="Expand screenshot" title="View full size" className="flex h-6 w-6 items-center justify-center border border-white/20 font-mono text-[10px] text-white/75 transition-colors hover:border-white hover:bg-white/10 hover:text-white">⤢</button>
                    </div>
                  </div>
                  <button type="button" onClick={()=>setLightbox(true)} className="group relative block aspect-[16/10] w-full overflow-hidden bg-[#0a1017] text-left" aria-label={`Inspect ${activeShot.label} screenshot full screen`}>
                    <img key={activeShot.src} src={activeShot.src} alt={`${activeProduct.name} — ${activeShot.label}: ${activeShot.caption}`} className="fade-in h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]" />
                    <span className="pointer-events-none absolute bottom-2.5 right-2.5 border border-white/25 bg-[#0a1017]/80 px-2.5 py-1 font-mono text-[9px] tracking-[.14em] text-white/85 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">EXPAND ⤢</span>
                  </button>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#0d161f] px-3 py-2">
                    <span className="font-mono text-[9px] font-bold uppercase tracking-[.16em] text-[#ffb09a]">{activeShot.label}</span>
                    <span className="font-body text-[11px] text-white/60">{activeShot.caption}</span>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
                  {activeShots.map((shot, i) => (
                    <button key={shot.src} type="button" onClick={()=>setShotIdx(i)} aria-label={`Show ${shot.label}`} aria-pressed={shotIdx===i} className={`group relative aspect-[16/10] overflow-hidden border transition-all ${shotIdx===i?'border-[#ff9f88] ring-1 ring-[#ff9f88]/60':'border-white/15 opacity-55 hover:border-white/50 hover:opacity-100'}`}>
                      <img src={shot.src} alt={shot.label} loading="lazy" className="h-full w-full object-cover object-top" />
                      <span className={`absolute bottom-0 left-0 bg-[#0a1017]/85 px-1 font-mono text-[8px] ${shotIdx===i?'text-[#ffae94]':'text-white/60'}`}>{String(i+1).padStart(2,'0')}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="relative z-10 mt-7">
                <div className="flex flex-wrap items-center gap-3">
                  <p className="font-mono text-[10px] tracking-[.25em] text-[#ffb09a]">MISSION {String(selected+1).padStart(2,'0')} / {activeProduct.district}</p>
                  <span className="border border-[#3f8a63]/60 bg-[#3f8a63]/15 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[.15em] text-[#74e7ba]">{activeProduct.status.label}</span>
                </div>
                <h3 className="mt-2 font-display text-[clamp(3rem,5vw,5.4rem)] font-black uppercase leading-[.84] tracking-tight">{activeProduct.name}</h3>
                <p className="font-body mt-4 max-w-[600px] text-sm leading-[1.7] text-white/75">{activeProduct.tagline}</p>
                <div className="mt-4 border-l-[3px] border-[#f69079] pl-4"><p className="font-mono text-[9px] font-bold tracking-[.2em] text-[#ffa38b]">THE PROBLEM</p><p className="font-body mt-1 max-w-[590px] text-[13px] leading-relaxed text-white/65">{activeProduct.problem}</p></div>
                <div className="mt-5 flex flex-wrap gap-2">{activeProduct.stack.map(tech => <span key={tech} className="border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[9px] tracking-[.12em] text-white/65">{tech}</span>)}</div>
                <div className="mt-6 flex flex-wrap items-center gap-4"><button onClick={()=>setPlaying(true)} className="game-button group">PLAY THIS WORLD <Arrow diagonal/></button>{activeProduct.liveUrl && <a href={activeProduct.liveUrl} target="_blank" rel="noreferrer" className="game-button-outline group">VISIT PRODUCT <Arrow diagonal/></a>}</div>
              </div>
            </div>
          ) : (
            <div key={selected} className="fade-in relative min-h-[520px] overflow-hidden bg-[#13202a] sm:min-h-[600px]"><img src={selected%2===0?'/images/mission-city.jpg':'/images/city-night.jpg'} alt="Cinematic fictional city environment" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-40"/><div className="absolute inset-0 bg-gradient-to-t from-[#101821] via-[#101821]/75 to-transparent"/><div className="relative flex h-full min-h-[520px] flex-col justify-end p-6 sm:min-h-[600px] sm:p-10 lg:p-12"><p className="font-mono text-[10px] tracking-[.25em] text-[#ffb09a]">MISSION {String(selected+1).padStart(2,'0')} / {activeProduct.district}</p><h3 className="mt-3 font-display text-[clamp(3.5rem,6vw,7.5rem)] font-black uppercase leading-[.83] tracking-tight">{activeProduct.name}</h3><p className="font-body mt-5 max-w-[580px] text-sm leading-[1.75] text-white/75">{activeProduct.tagline}</p><div className="mt-6 border-l-[3px] border-[#f69079] pl-4"><p className="font-mono text-[9px] font-bold tracking-[.2em] text-[#ffa38b]">THE PROBLEM</p><p className="font-body mt-1.5 max-w-[570px] text-[13px] leading-relaxed text-white/65">{activeProduct.problem}</p></div><div className="mt-6 flex flex-wrap items-center gap-4"><button onClick={()=>setPlaying(true)} className="game-button group">PLAY THIS WORLD <Arrow diagonal/></button>{activeProduct.liveUrl && <a href={activeProduct.liveUrl} target="_blank" rel="noreferrer" className="game-button-outline group">VISIT PRODUCT <Arrow diagonal/></a>}</div></div></div>
          )}
        </div>
      </div>
    </section>

    <section id="creator" className="relative min-h-[710px] scroll-mt-10 overflow-hidden bg-[#13202a]"><img src="/images/olamide.jpg" alt="Olamide Emmanuel Stephen" loading="lazy" className="creator-photo absolute inset-0 h-full w-full object-cover"/><div className="absolute inset-0 bg-gradient-to-r from-[#0d151e] via-[#0d151e]/85 to-[#0d151e]/25 max-md:bg-gradient-to-t max-md:from-[#0d151e] max-md:via-[#0d151e]/70 max-md:to-transparent"/><div className="relative mx-auto flex min-h-[710px] max-w-[1536px] items-end px-5 py-20 sm:px-10 lg:items-center lg:px-16"><div className="max-w-[680px]"><p className="font-mono text-[11px] font-bold tracking-[.3em] text-[#f49a83]">03 / THE CREATOR</p><h2 className="mt-5 font-display text-[clamp(4.5rem,9vw,10rem)] font-black uppercase leading-[.78] tracking-[-.035em]">MEET THE<br/><span className="outlined">BUILDER.</span></h2><p className="mt-8 font-display text-2xl font-bold uppercase tracking-[.08em]">OLAMIDE EMMANUEL STEPHEN</p><p className="font-body mt-3 max-w-[540px] text-[14px] leading-[1.8] text-white/72">Independent software developer, product builder and technology consultant. I turn practical ideas into dependable digital products and help businesses automate the work that slows them down.</p><div className="mt-7 flex flex-wrap gap-3 font-mono text-[9px] tracking-[.14em] text-[#f5aa96]"><span className="border border-[#f5aa96]/40 px-3 py-2">WEB & MOBILE</span><span className="border border-[#f5aa96]/40 px-3 py-2">AUTOMATION</span><span className="border border-[#f5aa96]/40 px-3 py-2">LAGOS, NIGERIA</span></div></div></div></section>

    <section className="bg-[#ece5d8] py-20 text-[#14212a] sm:py-28"><div className="mx-auto max-w-[1536px] px-5 sm:px-10 lg:px-16"><p className="font-mono text-[11px] font-bold tracking-[.3em] text-[#d36b5e]">04 / HOW IT GETS DONE</p><div className="mt-4 flex flex-wrap items-end justify-between gap-5"><h2 className="font-display text-[clamp(4rem,8vw,8rem)] font-black uppercase leading-[.8] tracking-[-.035em]">THE <span className="text-[#d66f5e]">PLAYBOOK.</span></h2><p className="font-body max-w-[300px] text-sm leading-relaxed text-[#14212a]/60">Great software is measured by how cleanly it solves a problem and holds up under real daily use.</p></div><div className="mt-12 grid border-t border-[#14212a]/25 sm:grid-cols-2 lg:grid-cols-3">{PROCESS_STEPS.map((step,i)=><div key={step.title} className="group border-b border-[#14212a]/25 p-6 transition-colors hover:bg-white/40 sm:border-r sm:p-8"><span className="font-mono text-[11px] text-[#c96358]">CHAPTER 0{i+1}</span><h3 className="mt-7 font-display text-3xl font-black uppercase leading-none transition-transform group-hover:translate-x-1">{step.title}</h3><p className="font-body mt-4 max-w-sm text-[13px] leading-[1.8] text-[#14212a]/65">{step.body}</p></div>)}</div></div></section>

    <section id="contact" className="relative scroll-mt-10 overflow-hidden bg-[#0b1119] py-20 sm:py-28"><div className="absolute inset-0 opacity-20"><img src="/images/city-night.jpg" alt="" loading="lazy" className="h-full w-full object-cover"/></div><div className="absolute inset-0 bg-gradient-to-r from-[#0b1119] via-[#0b1119]/90 to-[#0b1119]/65"/><div className="relative mx-auto grid max-w-[1536px] gap-12 px-5 sm:px-10 lg:grid-cols-2 lg:gap-20 lg:px-16"><div><p className="font-mono text-[11px] font-bold tracking-[.3em] text-[#f49a83]">05 / NEW MISSION</p><h2 className="mt-5 font-display text-[clamp(4.5rem,9vw,9rem)] font-black uppercase leading-[.78] tracking-[-.035em]">LET'S BUILD<br/><span className="gradient-text">WHAT'S NEXT.</span></h2><p className="font-body mt-8 max-w-md text-sm leading-[1.8] text-white/65">Got a product idea or a business problem that needs a better system? Send a brief. Let's turn the next big idea into something real.</p><a href="mailto:hello@oladevx.com" className="mt-8 inline-block border-b border-[#fba48d] pb-2 font-display text-2xl font-bold text-[#fba48d] hover:text-white">hello@oladevx.com ↗</a></div><form onSubmit={sendBrief} className="self-center border border-white/25 bg-[#111c26]/90 p-6 backdrop-blur-md sm:p-9"><p className="font-mono text-[10px] tracking-[.23em] text-[#ff9f88]">MISSION BRIEF / TRANSMISSION 001</p><h3 className="mt-3 font-display text-4xl font-black uppercase">TELL ME THE PLAN.</h3><div className="mt-6 space-y-5"><label className="block"><span className="font-mono text-[10px] tracking-[.2em] text-white/60">YOUR NAME</span><input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your name" className="font-body mt-2 w-full border-b border-white/30 bg-transparent py-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-[#ff9e86]"/></label><label className="block"><span className="font-mono text-[10px] tracking-[.2em] text-white/60">EMAIL ADDRESS</span><input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@company.com" className="font-body mt-2 w-full border-b border-white/30 bg-transparent py-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-[#ff9e86]"/></label><label className="block"><span className="font-mono text-[10px] tracking-[.2em] text-white/60">THE MISSION</span><textarea value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="What are we building?" rows={4} className="font-body mt-2 w-full resize-none border-b border-white/30 bg-transparent py-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-[#ff9e86]"/></label></div>{formError && <p role="alert" className="font-body mt-3 text-xs text-[#ff9e86]">{formError}</p>}<button type="submit" className="game-button mt-7 w-full">OPEN EMAIL & SEND BRIEF ↗</button><p className="font-body mt-4 text-xs text-white/45">This opens your email app with your brief prefilled.</p></form></div></section>

    <footer className="border-t border-white/15 bg-[#070c12] px-5 py-7 sm:px-10 lg:px-16"><div className="mx-auto flex max-w-[1408px] flex-wrap items-center justify-between gap-4"><p className="font-display text-2xl font-black italic">OLADEVX<span className="text-[#f7967d]">.</span><span className="ml-2 align-middle font-mono text-[8px] font-normal not-italic tracking-[.2em] text-white/40">CITY</span></p><p className="font-mono text-[9px] tracking-[.14em] text-white/45">© 2026 OLADEVX. IDEAS TO IMPACT. POWERED BY TECH.</p><button onClick={()=>window.scrollTo({top:0,behavior:'smooth'})} className="font-mono text-[10px] tracking-[.17em] text-[#f69b83]">BACK TO TOP ↑</button></div></footer>

    {lightbox && activeShots?.length && activeShot && (
      <div className="fixed inset-0 z-[90] flex flex-col justify-center bg-[#060b11]/95 p-4 backdrop-blur-md sm:p-8" role="dialog" aria-modal="true" aria-label={`${activeProduct.name} screenshot preview`} onClick={()=>setLightbox(false)}>
        <div className="mx-auto w-full max-w-6xl" onClick={e=>e.stopPropagation()}>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[10px] tracking-[.2em] text-[#ffb09a]">{activeProduct.name} · {String(shotIdx+1).padStart(2,'0')} / {String(activeShots.length).padStart(2,'0')} · {activeShot.label.toUpperCase()}</p>
              <p className="font-body mt-0.5 text-xs text-white/65">{activeShot.caption}</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={()=>setShotIdx(i=>(i-1+activeShots.length)%activeShots.length)} aria-label="Previous screenshot" className="flex h-9 w-9 items-center justify-center border border-white/30 bg-black/40 font-mono text-sm text-white hover:border-white hover:bg-white/15">‹</button>
              <button type="button" onClick={()=>setShotIdx(i=>(i+1)%activeShots.length)} aria-label="Next screenshot" className="flex h-9 w-9 items-center justify-center border border-white/30 bg-black/40 font-mono text-sm text-white hover:border-white hover:bg-white/15">›</button>
              <button type="button" onClick={()=>setLightbox(false)} aria-label="Close preview" className="border border-white/40 bg-black/50 px-3 py-2 font-mono text-[10px] tracking-[.16em] text-white hover:bg-white/15">CLOSE [ESC]</button>
            </div>
          </div>
          <div className="overflow-hidden border border-white/20 bg-[#0a1017] shadow-2xl">
            <img src={activeShot.src} alt={`${activeProduct.name} — ${activeShot.label}`} className="max-h-[76vh] w-full object-contain" />
          </div>
        </div>
      </div>
    )}

    {playing && <Suspense fallback={<div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0b1119] font-display text-3xl font-black tracking-wider">LOADING CITY...</div>}><Game onClose={() => setPlaying(false)} /></Suspense>}
  </main>;
}
