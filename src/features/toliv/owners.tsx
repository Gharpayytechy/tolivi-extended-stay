import { useEffect, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { grossRevenue, ownerEnquiryValid, ownerEntryCopy, ownerEntryPoints, ownerInterest, ownerOffer, ownerPropertyTypes, ownerStepError, ownerSteps, ownerSummaryRows, ownerSummaryText, pricingBasis, type OwnerEnquiry, type PricingMode } from './owners-model';
import { checklists, lifecycle, onboarding, ownerFaqs, responsibilities } from './owners-content';
import { AnchorNav, FaqSection, StayArt, SummaryPanel, go, inr } from './ui';

const nav = [['benefits', 'Benefits'], ['calculator', 'Calculator'], ['onboarding', 'Onboarding'], ['amenities', 'Amenities'], ['lifecycle', 'Stay lifecycle'], ['faq', 'FAQ'], ['enquire', 'Enquire']] as const;
const guests: [string, string][] = [['Relocating employees', 'Settling in before a long-term home.'], ['Interns and students', 'Furnished stays for internship periods.'], ['Project professionals', 'Weeks-long assignments in Bengaluru.'], ['Families between homes', 'A furnished base during a move.']];
const benefits: [string, string][] = [['Start without a fee', `${ownerOffer.feeWaiver}.`], ['Get paid quickly', `${ownerOffer.payouts}; the process is confirmed in writing during onboarding.`], ['Stay in control', `${ownerOffer.confirmation}.`], ['Fill gaps between tenants', `Stays of ${ownerOffer.stayRange} can use temporary vacancies.`]];

export function OwnersPage() {
  const [enq, setEnq] = useState<OwnerEnquiry>({ mode: 'pg' });
  const start = (context: string) => { setEnq(e => ({ ...e, context })); go('enquire'); };
  useEffect(() => { const c = ownerInterest(new URLSearchParams(window.location.search).get('interest')); if (c) setEnq(e => ({ ...e, context: c })); }, []);
  return <div className="tl-page">
    <section className="tl-wrap tl-hero"><div><span className="tl-eyebrow">TOLIV · SUPER OWNERS</span><h1>Your space. More possibilities.</h1><p className="tl-lead">Offer vacant beds, rooms and furnished flats in Bengaluru for stays of {ownerOffer.stayRange}.</p>
      <div className="tl-actions"><Button size="lg" onClick={() => go('enquire')}>Become a Super Owner <ArrowRight /></Button><Button size="lg" variant="outline" onClick={() => go('calculator')}>Estimate revenue</Button></div>
      <ul className="tl-facts"><li>{ownerOffer.feeWaiver}</li><li>{ownerOffer.payouts}</li><li>{ownerOffer.confirmation}</li><li>Stays of {ownerOffer.stayRange}</li></ul></div><StayArt variant="building" /></section>
    <AnchorNav items={nav} />

    <section id="benefits" className="tl-wrap tl-section"><span className="tl-eyebrow">WHY TOLIV</span><h2>More from the space you already have.</h2>
      <div className="tl-cards">{benefits.map(([t, d]) => <article key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
      <h3 className="tl-sub">Eligible categories</h3><ul className="tl-facts">{ownerPropertyTypes.map(t => <li key={t}>{t}</li>)}</ul>
      <h3 className="tl-sub">Guests Toliv is designed for</h3><div className="tl-cards">{guests.map(([t, d]) => <article key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
      <div className="tl-band"><div><span className="tl-eyebrow">CORPORATE PARTNERS</span><h2>Corporate relocation</h2><p>Companies relocate employees and project teams to Bengaluru. Furnished, ready inventory is easier to propose to them. Demand is not guaranteed.</p></div><Button size="lg" onClick={() => start('Corporate guests')}>Host corporate guests <ArrowRight /></Button></div>
      <h3 className="tl-sub">Start from your situation</h3><div className="tl-cards tl-cards-sm">{ownerEntryPoints.map(p => <button key={p} type="button" className="tl-pick" aria-pressed={enq.context === p} onClick={() => start(p)}><strong>{p}</strong><span>{ownerEntryCopy[p]}</span></button>)}</div></section>

    <Calculator />

    <section id="onboarding" className="tl-wrap tl-section"><span className="tl-eyebrow">NINE STAGES</span><h2>Evaluate. Shape. Optimize.</h2>
      <div className="tl-cards">{onboarding.map((p, pi) => <article key={p.phase}><h3>{p.phase}</h3><ol className="tl-steps-list">{p.steps.map(([t, d], i) => <li key={t}><span>{pi * 3 + i + 1}</span><div><strong>{t}</strong><p>{d}</p></div></li>)}</ol></article>)}</div></section>

    <Amenities />

    <section id="lifecycle" className="tl-wrap tl-section"><span className="tl-eyebrow">CHECK-IN TO CHECK-OUT</span><h2>The stay lifecycle.</h2><p className="tl-fine">Check-in and check-out times are agreed per property; none are set here.</p>
      <ol className="tl-steps-list tl-steps-grid">{lifecycle.map((s, i) => <li key={s}><span>{i + 1}</span><div><strong>{s}</strong></div></li>)}</ol>
      <p className="tl-note"><strong>Confirming within 2 hours.</strong> Keep availability current, keep notifications on and nominate a backup person. If you cannot host, say so quickly so the guest can be helped elsewhere.</p>
      <h3 className="tl-sub">Proposed responsibilities</h3><p className="tl-fine">A starting proposal for discussion, not a contract. Final roles are agreed in writing.</p>
      <div className="tl-scroll"><table className="tl-table"><thead><tr><th scope="col">Area</th><th scope="col">Owner</th><th scope="col">Toliv</th></tr></thead><tbody>{responsibilities.map(r => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody></table></div>
      <h3 className="tl-sub">Pricing &amp; payouts</h3><ul className="tl-facts"><li>PG: price {pricingBasis.pg}</li><li>Flat: price {pricingBasis.flat}</li><li>{ownerOffer.feeWaiver}</li><li>{ownerOffer.payouts}</li></ul></section>

    <FaqSection faqs={ownerFaqs} eyebrow={`${ownerFaqs.length} QUESTIONS`} title="Owner FAQ." placeholder="Search fees, check-in, damage…" />
    <Enquiry enq={enq} setEnq={setEnq} />

    <section className="tl-wrap tl-final"><h2>Looking for a place to stay instead?</h2><p>Furnished stays of 3–28 nights in Bengaluru.</p><Button asChild variant="outline" size="lg"><Link to="/for-customers">Toliv for customers <ArrowRight /></Link></Button></section>
    <div className="tl-sticky"><Button className="w-full" size="lg" onClick={() => go('enquire')}>Become a Super Owner <ArrowRight /></Button></div>
  </div>;
}

function Calculator() {
  const [mode, setMode] = useState<PricingMode>('pg'); const [rate, setRate] = useState(''); const [units, setUnits] = useState('1'); const [n, setN] = useState('15');
  const gross = grossRevenue({ mode, rate: Number(rate), units: Number(units), nights: Number(n) });
  return <section id="calculator" className="tl-wrap tl-section"><span className="tl-eyebrow">GROSS REVENUE CALCULATOR</span><h2>Estimate with your own numbers.</h2>
    <div className="tl-calc"><div><div className="tl-chips" role="radiogroup" aria-label="Property pricing">{(['pg', 'flat'] as const).map(m => <button key={m} type="button" role="radio" aria-checked={mode === m} aria-pressed={mode === m} className="tl-chip" onClick={() => setMode(m)}>{m === 'pg' ? 'PG (per bed)' : 'Flat (entire flat)'}</button>)}</div>
      <label className="tl-field">Your nightly price (₹ {pricingBasis[mode]})<Input type="number" inputMode="numeric" min="0" value={rate} onChange={e => setRate(e.target.value)} placeholder="Enter your price" /></label>
      <label className="tl-field">{mode === 'pg' ? 'Beds offered' : 'Flats offered'}<Input type="number" min="1" step="1" value={units} onChange={e => setUnits(e.target.value)} /></label>
      <label className="tl-field">Booked nights per month (0–31)<Input type="number" min="0" max="31" step="1" value={n} onChange={e => setN(e.target.value)} /></label></div>
      <div className="tl-result" aria-live="polite"><span>Estimated gross per month</span><strong>{rate && gross !== null ? inr(gross) : '—'}</strong><p>{rate ? (gross === null ? 'Check your inputs: whole-number units of 1 or more and nights 0–31.' : `${inr(Number(rate))} × ${units} × ${n} nights`) : 'Enter a nightly price to see an estimate.'}</p>
        <p className="tl-fine">Price × units × booked nights you enter. Gross before any fees after the first 30 nights, taxes, utilities or costs. Not a guarantee of bookings, occupancy or income.</p></div></div></section>;
}

function Amenities() {
  const [mode, setMode] = useState<'pg' | 'flat'>('pg');
  return <section id="amenities" className="tl-wrap tl-section"><span className="tl-eyebrow">AMENITY CHECKLISTS</span><h2>What guests look for.</h2>
    <div className="tl-chips" role="group" aria-label="Checklist type">{(['pg', 'flat'] as const).map(m => <button key={m} type="button" aria-pressed={mode === m} className="tl-chip" onClick={() => setMode(m)}>{m === 'pg' ? 'PG / co-living' : 'Flat / studio / serviced'}</button>)}</div>
    <div className="tl-cards">{Object.entries(checklists[mode]).map(([tier, items]) => <article key={tier}><h3>{tier}</h3><ul className="tl-checks">{items.map(i => <li key={i}><CheckCircle2 aria-hidden="true" />{i}</li>)}</ul></article>)}</div></section>;
}

function Enquiry({ enq, setEnq }: { enq: OwnerEnquiry; setEnq: (f: (e: OwnerEnquiry) => OwnerEnquiry) => void }) {
  const [step, setStep] = useState(0); const [err, setErr] = useState(''); const [reviewed, setReviewed] = useState(false);
  const set = (p: Partial<OwnerEnquiry>) => { setEnq(e => ({ ...e, ...p })); setErr(''); setReviewed(false); };
  const next = () => { const e = ownerStepError(step, enq); if (e) { setErr(e); return; } setStep(s => s + 1); };
  const review = () => { if (ownerEnquiryValid(enq)) { setErr(''); setReviewed(true); return; } const bad = [0, 1, 2, 3, 4].find(s => ownerStepError(s, enq)) ?? 0; setStep(bad); setErr(ownerStepError(bad, enq)); };
  return <section id="enquire" className="tl-wrap tl-section"><span className="tl-eyebrow">FIVE QUICK STEPS</span><h2>Tell us about your space.</h2>{enq.context && <p className="tl-fine">Starting from: <strong>{enq.context}</strong> <Button variant="link" size="sm" onClick={() => set({ context: '' })}>Clear</Button></p>}
    <ol className="tl-progress" aria-label="Progress">{ownerSteps.map((s, i) => <li key={s} aria-current={i === step ? 'step' : undefined} data-done={i < step}>{i + 1}. {s}</li>)}</ol>
    <div className="tl-form"><h3>Step {step + 1} of {ownerSteps.length}: {ownerSteps[step]}</h3>
      {step === 0 && <div className="tl-chips" role="group" aria-label="Property type">{ownerPropertyTypes.map(t => <button key={t} type="button" className="tl-chip" aria-pressed={enq.propertyType === t} onClick={() => set({ propertyType: t, mode: t === 'PG' || t === 'Co-living' ? 'pg' : 'flat' })}>{t}</button>)}</div>}
      {step === 1 && <label className="tl-field">Area or locality in Bengaluru<Input value={enq.location ?? ''} maxLength={120} onChange={e => set({ location: e.target.value })} placeholder="e.g. Koramangala" /></label>}
      {step === 2 && <label className="tl-field">{enq.mode === 'pg' ? 'Beds available' : 'Flats / units available'}<Input type="number" min="1" step="1" value={enq.units ?? ''} onChange={e => set({ units: e.target.value })} /></label>}
      {step === 3 && <label className="tl-field">Expected nightly price, optional (₹ {pricingBasis[enq.mode || 'pg']})<Input type="number" min="1" value={enq.nightlyPrice ?? ''} onChange={e => set({ nightlyPrice: e.target.value })} /><span className="tl-fine">A suggestion only; final price agreed in writing.</span></label>}
      {step === 4 && <><label className="tl-field">Your name, optional<Input value={enq.name ?? ''} maxLength={80} onChange={e => set({ name: e.target.value })} /></label><label className="tl-field">Email or mobile number, optional<Input value={enq.contact ?? ''} maxLength={255} onChange={e => set({ contact: e.target.value })} /></label><label className="tl-field">Preferred contact time, optional<Input value={enq.contactPreference ?? ''} maxLength={80} onChange={e => set({ contactPreference: e.target.value })} placeholder="e.g. weekday evenings" /></label><label className="tl-field">Notes, optional<Input value={enq.notes ?? ''} maxLength={500} onChange={e => set({ notes: e.target.value })} /></label><p className="tl-fine">Nothing is saved or sent from this page.</p></>}
      {err && <p role="alert" className="tl-error">{err}</p>}
      <div className="tl-form-actions">{step > 0 && <Button variant="outline" onClick={() => { setErr(''); setReviewed(false); setStep(s => s - 1); }}><ArrowLeft />Back</Button>}{step < 4 ? <Button onClick={next}>Continue <ArrowRight /></Button> : <Button onClick={review}>Review my enquiry</Button>}</div>
      {step === 4 && reviewed && <SummaryPanel rows={ownerSummaryRows(enq)} text={ownerSummaryText(enq)} filename="toliv-owner-enquiry.txt" />}
    </div></section>;
}
