import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, ArrowLeft, Building2, BedDouble, Hotel, Home, Briefcase, Users, GraduationCap, Wallet, Clock, BadgeIndianRupee, Search, MessageCircle, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { inventory, type Stay } from './inventory';
import { buildOwnerWhatsAppUrl, grossRevenue, ownerEntryPoints, ownerOffer, ownerPropertyTypes, ownerStepError, pricingBasis, type OwnerEnquiry, type PricingMode } from './owners-model';
import { checklists, lifecycle, onboarding, ownerFaqs, responsibilities } from './owners-content';

const nav = [['benefits','Benefits'],['calculator','Calculator'],['onboarding','Onboarding'],['amenities','Amenities'],['lifecycle','Stay lifecycle'],['faq','FAQ'],['enquire','Enquire']] as const;
const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;

export function OwnersPage({ initialContext = '', backTo = 'home' }: { initialContext?: string; backTo?: 'home' | 'companies' } = {}) {
  const photo = inventory.find(s => s.kind === 'property' && s.images.length);
  const [enq, setEnq] = useState<OwnerEnquiry>(() => ({ mode: 'pg', ...(initialContext ? { context: initialContext } : {}) }));
  const start = (context: string) => { setEnq(e => ({ ...e, context })); go('enquire'); };
  return <div className="owners-page">
    <div className="page-width owners-back">{backTo === 'companies' ? <Link to="/companies"><ArrowLeft />Back to For companies</Link> : <Link to="/"><ArrowLeft />Back to stays</Link>}</div>
    <section className="page-width owners-hero">
      <div><span className="eyebrow">GHARPAYY XPLORE · SUPER OWNERS</span><h1>Your space. More possibilities.</h1><p className="muted-copy">List vacant beds, rooms and furnished flats for stays of {ownerOffer.stayRange} with guests who are moving to Bengaluru.</p>
        <div className="owners-hero-actions"><Button size="lg" onClick={() => go('enquire')}>Become a Super Owner <ArrowRight /></Button><Button size="lg" variant="outline" asChild><a href={buildOwnerWhatsAppUrl({})} target="_blank" rel="noopener noreferrer"><MessageCircle />Skip to WhatsApp</a></Button></div></div>
      {photo && <HeroPhoto stay={photo} />}
    </section>
    <ul className="page-width owners-offer" aria-label="Super Owner offer"><li><BadgeIndianRupee />{ownerOffer.feeWaiver}</li><li><Wallet />{ownerOffer.payouts}</li><li><Clock />{ownerOffer.confirmation}</li><li><BedDouble />Stays of {ownerOffer.stayRange}</li></ul>
    <nav className="owners-anchors" aria-label="On this page"><div className="page-width">{nav.map(([id, l]) => <a key={id} href={`#${id}`} onClick={e => { e.preventDefault(); go(id); }}>{l}</a>)}</div></nav>

    <section id="benefits" className="page-width owners-section"><span className="eyebrow">WHY XPLORE</span><h2>More from the space you already have.</h2>
      <div className="owners-cards">{[[BadgeIndianRupee,'Start without a fee',`${ownerOffer.feeWaiver}.`],[Wallet,'Get paid quickly',`${ownerOffer.payouts}; process confirmed during onboarding.`],[Clock,'Stay in control','You confirm each request — within 2 hours.'],[BedDouble,'Fill gaps between tenants','Short 3–28 night stays can use temporary vacancies.']].map(([I, t, d]) => { const Icon = I as typeof Clock; return <article key={t as string}><Icon /><h3>{t as string}</h3><p>{d as string}</p></article>; })}</div>
      <h3 className="owners-sub">Eligible categories</h3><ul className="owners-chips">{ownerPropertyTypes.map(t => <li key={t}>{t}</li>)}</ul>
      <h3 className="owners-sub">Guests xplore serves</h3><div className="owners-cards">{[[Briefcase,'Relocating employees','Settling in before a long-term home.'],[GraduationCap,'Interns','Furnished stays for internship periods.'],[Building2,'Project professionals','Weeks-long assignments in Bengaluru.'],[Home,'Families between homes','A furnished base during a move.']].map(([I, t, d]) => { const Icon = I as typeof Clock; return <article key={t as string}><Icon /><h3>{t as string}</h3><p>{d as string}</p></article>; })}</div>
      <div className="owners-callout"><Users /><div><h3>Corporate relocation</h3><p>Companies relocate employees and project teams to Bengaluru. Offering furnished, ready inventory makes your space easier to propose. Demand is not guaranteed.</p></div><Button variant="outline" onClick={() => start('Corporate guests')}>Host corporate guests</Button></div>
      <h3 className="owners-sub">Start from your situation</h3><div className="owners-entry">{ownerEntryPoints.map(p => <Button key={p} variant="outline" onClick={() => start(p)}>{p} <ArrowRight /></Button>)}</div>
    </section>

    <Calculator />

    <section id="onboarding" className="page-width owners-section"><span className="eyebrow">NINE STAGES</span><h2>Evaluate. Shape. Optimize.</h2>
      <ol className="owners-phases">{onboarding.map((p, pi) => <li key={p.phase}><h3>{p.phase}</h3><ol>{p.steps.map(([t, d], i) => <li key={t}><span>{pi * 3 + i + 1}</span><div><strong>{t}</strong><p>{d}</p></div></li>)}</ol></li>)}</ol></section>

    <Amenities />

    <section id="lifecycle" className="page-width owners-section"><span className="eyebrow">CHECK-IN TO CHECK-OUT</span><h2>The stay lifecycle.</h2><p className="fine-print">Check-in and check-out times are agreed per property; none are set here.</p>
      <ol className="owners-lifecycle">{lifecycle.map((s, i) => <li key={s}><span>{i + 1}</span>{s}</li>)}</ol>
      <div className="owners-callout"><Clock /><div><h3>Confirming within 2 hours</h3><p>Keep availability current, enable WhatsApp notifications, and nominate a backup person. If you cannot host, say so quickly so the guest can be helped elsewhere.</p></div></div>
      <h3 className="owners-sub">Proposed responsibilities</h3><p className="fine-print">A starting proposal for discussion, not a contract. Final roles are agreed in writing.</p>
      <div className="compare-scroll"><table className="owners-table"><thead><tr><th scope="col">Area</th><th scope="col">Owner</th><th scope="col">Gharpayy</th></tr></thead><tbody>{responsibilities.map(r => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody></table></div>
      <h3 className="owners-sub">Pricing & payouts</h3><ul className="owners-list"><li>PG: price {pricingBasis.pg}.</li><li>Flat: price {pricingBasis.flat}.</li><li>{ownerOffer.feeWaiver}.</li><li>{ownerOffer.payouts}.</li></ul>
    </section>

    <section className="page-width owners-section"><div className="owners-dashboard" aria-label="Future dashboard preview"><span className="owners-badge">Future preview · not available yet</span><h3>Owner dashboard</h3><p>A planned view of requests, stays and payouts. It does not exist yet and shows no real data.</p><div className="owners-dash-grid" aria-hidden="true"><div>Requests —</div><div>Upcoming stays —</div><div>Payouts —</div></div></div></section>

    <Faq />
    <Enquiry enq={enq} setEnq={setEnq} />

    <section className="page-width owners-final"><h2>Ready to open your doors?</h2><p>{ownerOffer.feeWaiver}. {ownerOffer.payouts}.</p><Button size="lg" onClick={() => go('enquire')}>Start my enquiry <ArrowRight /></Button></section>
    <div className="owners-sticky"><Button className="w-full" size="lg" onClick={() => go('enquire')}>Become a Super Owner <ArrowRight /></Button></div>
  </div>;
}

/** Official photo of the named property only; the whole figure is dropped if it cannot load, so no caption is left without its photo. */
function HeroPhoto({ stay }: { stay: Stay }) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => { const img = ref.current; if (img && img.complete && img.naturalWidth === 0) setFailed(true); }, []);
  const photo = stay.images[0];
  if (!photo || failed) return null;
  return <figure className="owners-hero-photo"><img ref={ref} src={photo.url} alt={`${stay.name} — photo published by Gharpayy`} loading="eager" fetchPriority="high" onError={() => setFailed(true)} /><figcaption className="fine-print">{stay.name}, {stay.locality} · photo published by Gharpayy</figcaption></figure>;
}

function Calculator() {
  const [mode, setMode] = useState<PricingMode>('pg');
  const [rate, setRate] = useState(''); const [units, setUnits] = useState('1'); const [n, setN] = useState('15');
  const gross = grossRevenue({ mode, rate: Number(rate), units: Number(units), nights: Number(n) });
  return <section id="calculator" className="page-width owners-section"><span className="eyebrow">GROSS REVENUE CALCULATOR</span><h2>Estimate with your own numbers.</h2>
    <div className="owners-calc"><div><div className="owners-toggle" role="radiogroup" aria-label="Property pricing">{(['pg', 'flat'] as const).map(m => <button key={m} type="button" role="radio" aria-checked={mode === m} className={mode === m ? 'active' : ''} onClick={() => setMode(m)}>{m === 'pg' ? 'PG (per bed)' : 'Flat (entire flat)'}</button>)}</div>
      <label className="field-label">Your nightly price (₹ {pricingBasis[mode]})<Input type="number" inputMode="numeric" min="0" value={rate} onChange={e => setRate(e.target.value)} placeholder="Enter your price" /></label>
      <label className="field-label">{mode === 'pg' ? 'Beds offered' : 'Flats offered'}<Input type="number" min="1" step="1" value={units} onChange={e => setUnits(e.target.value)} /></label>
      <label className="field-label">Booked nights per month (0–31)<Input type="number" min="0" max="31" step="1" value={n} onChange={e => setN(e.target.value)} /></label></div>
      <div className="owners-result" aria-live="polite"><span>Estimated gross per month</span><strong>{rate && gross !== null ? inr(gross) : '—'}</strong><p className="fine-print">{rate ? (gross === null ? 'Check your inputs: whole-number units ≥ 1 and nights 0–31.' : `${inr(Number(rate))} × ${units} × ${n} nights`) : 'Enter a nightly price to see an estimate.'}</p>
        <p className="fine-print">Assumptions: price × units × booked nights you enter. Gross before any fees after the first 30 nights, taxes, utilities or costs. Not a guarantee of bookings, occupancy or income.</p></div></div></section>;
}

function Amenities() {
  const [mode, setMode] = useState<'pg' | 'flat'>('pg');
  return <section id="amenities" className="page-width owners-section"><span className="eyebrow">AMENITY CHECKLISTS</span><h2>What guests look for.</h2>
    <div className="owners-toggle" role="tablist" aria-label="Checklist type">{(['pg', 'flat'] as const).map(m => <button key={m} type="button" role="tab" aria-selected={mode === m} className={mode === m ? 'active' : ''} onClick={() => setMode(m)}>{m === 'pg' ? 'PG / co-living' : 'Flat / studio / serviced'}</button>)}</div>
    <div className="owners-cards" role="tabpanel">{Object.entries(checklists[mode]).map(([tier, items]) => <article key={tier}><h3>{tier}</h3><ul className="owners-list">{items.map(i => <li key={i}><CheckCircle2 />{i}</li>)}</ul></article>)}</div></section>;
}

function Faq() {
  const [q, setQ] = useState('');
  const list = useMemo(() => { const t = q.trim().toLowerCase(); return t ? ownerFaqs.filter(f => (f.q + f.a + f.cat).toLowerCase().includes(t)) : ownerFaqs; }, [q]);
  return <section id="faq" className="page-width owners-section"><span className="eyebrow">{ownerFaqs.length} QUESTIONS</span><h2>Owner FAQ.</h2>
    <label className="owners-search"><Search aria-hidden="true" /><span className="sr-only">Search questions</span><Input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Search fees, check-in, damage…" /></label>
    <p className="fine-print" role="status">{list.length} of {ownerFaqs.length} questions</p>
    {list.length ? <Accordion type="multiple" className="owners-faq">{list.map(f => <AccordionItem key={f.q} value={f.q}><AccordionTrigger className="owners-faq-q"><span><small className="eyebrow">{f.cat}</small><br />{f.q}</span></AccordionTrigger><AccordionContent className="owners-faq-a">{f.a}</AccordionContent></AccordionItem>)}</Accordion> : <p>No matching questions. Ask us on WhatsApp.</p>}</section>;
}

const steps = ['Property type', 'Location', 'Inventory', 'Nightly price', 'Contact'];
function Enquiry({ enq, setEnq }: { enq: OwnerEnquiry; setEnq: (f: (e: OwnerEnquiry) => OwnerEnquiry) => void }) {
  const [step, setStep] = useState(0); const [err, setErr] = useState('');
  const set = (p: Partial<OwnerEnquiry>) => { setEnq(e => ({ ...e, ...p })); setErr(''); };
  const next = () => { const e = ownerStepError(step, enq); if (e) { setErr(e); return; } setStep(s => s + 1); };
  const valid = [0, 1, 2, 3].every(s => !ownerStepError(s, enq));
  return <section id="enquire" className="page-width owners-section owners-enquiry"><span className="eyebrow">FIVE QUICK STEPS</span><h2>Tell us about your space.</h2>{enq.context && <p className="fine-print">Starting from: <strong>{enq.context}</strong> <Button variant="link" size="sm" onClick={() => set({ context: '' })}>Clear</Button></p>}
    <ol className="owners-steps" aria-label="Progress">{steps.map((s, i) => <li key={s} aria-current={i === step ? 'step' : undefined} className={i <= step ? 'done' : ''}>{i + 1}. {s}</li>)}</ol>
    <div className="framed-tool">
      {step === 0 && <fieldset><legend className="field-label">Property type</legend><div className="owners-entry">{ownerPropertyTypes.map(t => <Button key={t} type="button" variant={enq.propertyType === t ? 'default' : 'outline'} aria-pressed={enq.propertyType === t} onClick={() => set({ propertyType: t, mode: t === 'PG' || t === 'Co-living' ? 'pg' : 'flat' })}>{t === 'Hotel' ? <Hotel /> : t === 'PG' || t === 'Co-living' ? <BedDouble /> : <Home />}{t}</Button>)}</div></fieldset>}
      {step === 1 && <label className="field-label">Area or locality in Bengaluru<Input autoFocus value={enq.location ?? ''} onChange={e => set({ location: e.target.value })} placeholder="e.g. Koramangala" /></label>}
      {step === 2 && <label className="field-label">{enq.mode === 'pg' ? 'Beds available' : 'Flats / units available'}<Input autoFocus type="number" min="1" step="1" value={enq.units ?? ''} onChange={e => set({ units: e.target.value })} /></label>}
      {step === 3 && <label className="field-label">Expected nightly price, optional (₹ {pricingBasis[enq.mode || 'pg']})<Input autoFocus type="number" min="1" value={enq.nightlyPrice ?? ''} onChange={e => set({ nightlyPrice: e.target.value })} /><span className="fine-print">A suggestion only; final price agreed in writing.</span></label>}
      {step === 4 && <><label className="field-label">Your name, optional<Input autoFocus value={enq.name ?? ''} onChange={e => set({ name: e.target.value })} /></label><label className="field-label">Preferred contact time, optional<Input value={enq.contactPreference ?? ''} onChange={e => set({ contactPreference: e.target.value })} placeholder="e.g. weekday evenings" /></label><label className="field-label">Notes, optional<Input value={enq.notes ?? ''} onChange={e => set({ notes: e.target.value })} /></label><p className="fine-print">Nothing is saved or sent from this page. WhatsApp opens with your message; you choose whether to send it.</p></>}
      {err && <p role="alert" className="validation-error">{err}</p>}
      <div className="owners-step-actions">{step > 0 && <Button variant="outline" onClick={() => { setErr(''); setStep(s => s - 1); }}><ArrowLeft />Back</Button>}{step < 4 ? <Button onClick={next}>Continue <ArrowRight /></Button> : <Button asChild><a href={buildOwnerWhatsAppUrl(enq)} target="_blank" rel="noopener noreferrer" aria-disabled={!valid} onClick={e => { if (!valid) { e.preventDefault(); setErr('Complete the earlier steps before opening WhatsApp.'); } }}>Open WhatsApp <ArrowRight /></a></Button>}</div>
      <Button variant="link" asChild className="owners-skip"><a href={buildOwnerWhatsAppUrl(enq)} target="_blank" rel="noopener noreferrer">Skip the steps and chat on WhatsApp</a></Button>
    </div></section>;
}
