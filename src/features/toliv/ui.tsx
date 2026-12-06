import { useMemo, useState, type ReactNode } from 'react';
import { Link, useRouterState } from '@tanstack/react-router';
import { ArrowRight, Clock, Copy, Download, ExternalLink, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { brand, contactConfig, contactHref, contactPendingMessage } from './config';

export const go = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  const calm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
};
export const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;

export function TolivShell({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: s => s.location.pathname });
  const owners = path === '/for-owners';
  const landing = owners || path === '/' || path === '/for-customers';
  return <div className="tl-app">
    <a href="#main" className="tl-skip">Skip to content</a>
    <header className="tl-header"><div className="tl-wrap tl-header-in">
      <Link to="/" className="tl-wordmark" aria-label="Toliv home">{brand.name}</Link>
      <nav className="tl-nav" aria-label="Main navigation">
        <Link to="/for-customers" data-active={landing && !owners} aria-current={landing && !owners ? 'page' : undefined}>For customers</Link>
        <Link to="/for-owners" data-active={owners} aria-current={owners ? 'page' : undefined}>For owners</Link>
      </nav>
      {landing && <Button className="tl-header-cta" onClick={() => go('enquire')}>{owners ? 'List my space' : 'Find my stay'} <ArrowRight /></Button>}
    </div></header>
    <main id="main">{children}</main>
    <footer className="tl-footer"><div className="tl-wrap tl-footer-in">
      <div><Link to="/" className="tl-wordmark">{brand.name}</Link><p>{brand.tagline}</p><p>Furnished, flexible stays of 3–28 nights in {brand.city}.</p></div>
      <nav aria-label="Footer"><h2>Stay with Toliv</h2><Link to="/for-customers">For customers</Link><Link to="/for-customers" hash="how">How it works</Link><Link to="/for-customers" hash="faq">Customer questions</Link></nav>
      <nav aria-label="Footer owners"><h2>Host with Toliv</h2><Link to="/for-owners">For owners</Link><Link to="/for-owners" hash="calculator">Revenue calculator</Link><Link to="/for-owners" hash="faq">Owner questions</Link></nav>
      <div><h2>Contact</h2><p className="tl-pending"><Clock aria-hidden="true" />{contactPendingMessage}.</p></div>
      <p className="tl-fine tl-footer-note">Toliv shows no properties, prices or availability on this site. Enquiries prepared here stay on your device and are not submitted. Rates, deposits, amenities and terms are confirmed per property before any booking.</p>
    </div></footer>
  </div>;
}

/** Readable on-device summary with copy and download. It never claims the enquiry was sent. */
export function SummaryPanel({ rows, text, filename, heading = 'Your enquiry summary' }: { rows: [string, string][]; text: string; filename: string; heading?: string }) {
  const [status, setStatus] = useState('');
  const href = contactHref(text);
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setStatus('Summary copied. It has not been sent to Toliv.'); }
    catch { setStatus('Your browser blocked copying. Use Download summary instead.'); }
  };
  const download = () => {
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
    const a = document.createElement('a'); a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
    setStatus(`Summary downloaded as ${filename}. It has not been sent to Toliv.`);
  };
  return <section className="tl-summary" aria-labelledby="tl-summary-h">
    <div className="tl-summary-head"><h3 id="tl-summary-h" tabIndex={-1}>{heading}</h3><span className="tl-badge">Not submitted</span></div>
    <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    <div className="tl-summary-actions"><Button type="button" onClick={copy}><Copy />Copy summary</Button><Button type="button" variant="outline" onClick={download}><Download />Download summary</Button></div>
    {href && contactConfig.channel
      ? <><Button asChild variant="outline"><a href={href} target="_blank" rel="noopener noreferrer"><ExternalLink />{contactConfig.channel.label}</a></Button><p className="tl-fine">Opens Toliv’s contact channel in a new tab. You choose whether to send your summary.</p></>
      : <p className="tl-pending" role="note"><Clock aria-hidden="true" /><span><strong>{contactPendingMessage}.</strong> This enquiry has not been submitted, stored or shared. Copy or download it so it is ready when the channel opens.</span></p>}
    <p className="tl-status" role="status" aria-live="polite">{status}</p>
  </section>;
}

export function FaqSection({ faqs, eyebrow, title, placeholder }: { faqs: { cat: string; q: string; a: string }[]; eyebrow: string; title: string; placeholder: string }) {
  const [q, setQ] = useState(''); const [cat, setCat] = useState('All');
  const cats = useMemo(() => ['All', ...Array.from(new Set(faqs.map(f => f.cat)))], [faqs]);
  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return faqs.filter(f => (cat === 'All' || f.cat === cat) && (!t || (f.q + ' ' + f.a + ' ' + f.cat).toLowerCase().includes(t)));
  }, [q, cat, faqs]);
  return <section id="faq" className="tl-wrap tl-section"><span className="tl-eyebrow">{eyebrow}</span><h2>{title}</h2>
    <div className="tl-faq-tools">
      <label className="tl-search"><Search aria-hidden="true" /><span className="sr-only">Search questions</span><Input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder={placeholder} maxLength={80} /></label>
      <div className="tl-chips" role="group" aria-label="Filter questions by topic">{cats.map(c => <button key={c} type="button" className="tl-chip" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}</div>
    </div>
    <p className="tl-fine" role="status">{list.length} of {faqs.length} questions</p>
    {list.length
      ? <Accordion type="multiple" className="tl-faq">{list.map(f => <AccordionItem key={f.q} value={f.q}><AccordionTrigger className="tl-faq-q"><span><small>{f.cat}</small>{f.q}</span></AccordionTrigger><AccordionContent className="tl-faq-a">{f.a}</AccordionContent></AccordionItem>)}</Accordion>
      : <div className="tl-empty"><p>No questions match that search.</p><Button variant="outline" onClick={() => { setQ(''); setCat('All'); }}>Show all questions</Button></div>}
  </section>;
}

export function AnchorNav({ items }: { items: readonly (readonly [string, string])[] }) {
  return <nav className="tl-anchors" aria-label="On this page"><div className="tl-wrap">{items.map(([id, l]) => <a key={id} href={`#${id}`} onClick={e => { e.preventDefault(); go(id); }}>{l}</a>)}</div></nav>;
}

/** Neutral illustration: no real property is depicted. */
export function StayArt({ variant }: { variant: 'room' | 'building' }) {
  return <svg className="tl-art" viewBox="0 0 400 360" role="img" aria-label={variant === 'room' ? 'Illustration of a furnished room with an arched window' : 'Illustration of a building with lit windows'}>
    <rect x="0" y="0" width="400" height="360" rx="28" fill="var(--tl-paper)" />
    {variant === 'room' ? <>
      <path d="M130 250V130a70 70 0 0 1 140 0v120z" fill="var(--tl-green-soft)" stroke="var(--tl-ink)" strokeWidth="3" />
      <circle cx="228" cy="128" r="26" fill="var(--tl-green)" />
      <path d="M200 60v190M130 160h140" stroke="var(--tl-ink)" strokeWidth="3" />
      <rect x="40" y="250" width="320" height="6" rx="3" fill="var(--tl-ink)" />
      <rect x="60" y="268" width="170" height="44" rx="10" fill="var(--tl-ink)" />
      <rect x="72" y="256" width="60" height="22" rx="8" fill="var(--tl-card)" stroke="var(--tl-ink)" strokeWidth="3" />
      <rect x="258" y="270" width="64" height="48" rx="8" fill="var(--tl-card)" stroke="var(--tl-ink)" strokeWidth="3" />
      <path d="M276 270v-10a14 14 0 0 1 28 0v10" fill="none" stroke="var(--tl-ink)" strokeWidth="3" />
      <path d="M330 250c0-30 10-46 24-54-2 22-6 40-24 54zM330 250c-2-24-12-36-24-42 2 18 8 32 24 42z" fill="var(--tl-green)" />
      <rect x="320" y="250" width="20" height="24" rx="4" fill="var(--tl-ink)" />
    </> : <>
      <rect x="90" y="70" width="150" height="240" rx="10" fill="var(--tl-card)" stroke="var(--tl-ink)" strokeWidth="3" />
      <rect x="240" y="140" width="80" height="170" rx="10" fill="var(--tl-green-soft)" stroke="var(--tl-ink)" strokeWidth="3" />
      {[0, 1, 2, 3].map(r => [0, 1, 2].map(c => <rect key={`${r}-${c}`} x={108 + c * 42} y={92 + r * 46} width="28" height="30" rx="5" fill={(r + c) % 3 === 0 ? 'var(--tl-green)' : 'var(--tl-paper)'} stroke="var(--tl-ink)" strokeWidth="2.5" />))}
      {[0, 1, 2].map(r => <rect key={r} x="264" y={162 + r * 44} width="32" height="26" rx="5" fill={r === 1 ? 'var(--tl-green)' : 'var(--tl-card)'} stroke="var(--tl-ink)" strokeWidth="2.5" />)}
      <rect x="150" y="272" width="30" height="38" rx="5" fill="var(--tl-ink)" />
      <rect x="40" y="310" width="320" height="6" rx="3" fill="var(--tl-ink)" />
      <circle cx="318" cy="72" r="24" fill="var(--tl-green)" />
    </>}
  </svg>;
}
