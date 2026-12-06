import { useEffect, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { brand } from './config';
import { addNights, iso, nightsError, stayConfig } from './stay-rules';
import { amenityPrefs, areas, budgetGap, customerIntent, customerStepError, customerSteps, customerSummaryRows, customerSummaryText, depositPrefs, emptyEnquiry, firstInvalidStep, flexibleArea, optionalSteps, personas, stayEstimate, stayTypes, type CustomerEnquiry } from './customer-model';
import { arrivalGuide, comparison, customerFaqs, hrNeeds, howItWorks, trustPoints } from './customer-content';
import { AnchorNav, FaqSection, StayArt, SummaryPanel, go, inr } from './ui';

const nav = [['why', 'Why Toliv'], ['who', 'Who it is for'], ['plan', 'Plan your stay'], ['how', 'How it works'], ['calculator', 'Estimate'], ['teams', 'Teams'], ['faq', 'FAQ'], ['enquire', 'Enquire']] as const;
const toggle = (list: string[], v: string) => (list.includes(v) ? list.filter(x => x !== v) : [...list, v]);

export function CustomerPage() {
  const [enq, setEnq] = useState<CustomerEnquiry>(emptyEnquiry);
  const [step, setStep] = useState(0);
  const set = (p: Partial<CustomerEnquiry>) => setEnq(e => ({ ...e, ...p }));
  const start = (persona: string) => { const id = customerIntent(persona); if (id) { set({ persona: id }); setStep(1); } go('enquire'); };
  useEffect(() => { const id = customerIntent(new URLSearchParams(window.location.search).get('persona')); if (id) { setEnq(e => ({ ...e, persona: id })); setStep(1); } }, []);
  return <div className="tl-page">
    <section className="tl-wrap tl-hero"><div><span className="tl-eyebrow">TOLIV · {brand.city.toUpperCase()}</span><h1>{brand.tagline}</h1><p className="tl-lead">Furnished, flexible stays of {stayConfig.minimumNights}–{stayConfig.maximumNights} nights in {brand.city}. Tell us what you need and we match options to it.</p>
      <div className="tl-actions"><Button size="lg" onClick={() => go('enquire')}>Find my stay <ArrowRight /></Button><Button size="lg" variant="outline" onClick={() => go('how')}>How it works</Button></div>
      <ul className="tl-facts"><li>3–28 nights</li><li>Furnished</li><li>Bengaluru</li><li>Requirement first</li></ul></div><StayArt variant="room" /></section>
    <AnchorNav items={nav} />

    <section id="why" className="tl-wrap tl-section"><span className="tl-eyebrow">WHY TOLIV</span><h2>Longer than a hotel night. Lighter than a lease.</h2>
      <div className="tl-scroll"><table className="tl-table"><thead><tr><th scope="col">&nbsp;</th><th scope="col">Hotel</th><th scope="col">Toliv</th><th scope="col">Long lease</th></tr></thead><tbody>{comparison.map(r => <tr key={r.row}><th scope="row">{r.row}</th><td>{r.hotel}</td><td className="tl-hl">{r.toliv}</td><td>{r.lease}</td></tr>)}</tbody></table></div>
      <p className="tl-fine">A general comparison. Toliv does not claim to cost less than a hotel or a lease; compare confirmed totals for your dates.</p></section>

    <section id="who" className="tl-wrap tl-section"><span className="tl-eyebrow">EIGHT WAYS PEOPLE ARRIVE</span><h2>Who Toliv is for.</h2>
      <div className="tl-cards">{personas.map(p => <article key={p.id}><h3>{p.label}</h3><p>{p.line}</p><p className="tl-fine">{p.need}</p><Button variant="outline" onClick={() => start(p.id)}>Plan as {p.label.toLowerCase()} <ArrowRight /></Button></article>)}</div></section>

    <section id="plan" className="tl-wrap tl-section"><span className="tl-eyebrow">PLAN YOUR STAY</span><h2>Start with the basics.</h2><p className="tl-fine">Each choice below is added to your enquiry. These are preferences, not available listings.</p>
      <h3 className="tl-sub">How many nights?</h3><div className="tl-chips" role="group" aria-label="Stay length">{stayConfig.presets.map(n => <button key={n} type="button" className="tl-chip" aria-pressed={enq.nights === String(n)} onClick={() => set({ nights: String(n) })}>{n} nights</button>)}</div>
      <h3 className="tl-sub">Which area?</h3><div className="tl-cards tl-cards-sm">{areas.map(a => <button key={a.name} type="button" className="tl-pick" aria-pressed={enq.areas.includes(a.name)} onClick={() => set({ areas: toggle(enq.areas.filter(x => x !== flexibleArea), a.name) })}><strong>{a.name}</strong><span>{a.near}</span></button>)}</div>
      <h3 className="tl-sub">What kind of stay?</h3><div className="tl-cards tl-cards-sm">{stayTypes.map(t => <button key={t.id} type="button" className="tl-pick" aria-pressed={enq.stayType === t.id} onClick={() => set({ stayType: t.id })}><strong>{t.label}</strong><span>{t.line}</span></button>)}</div>
      <h3 className="tl-sub">Amenities, depending on the property</h3><div className="tl-cards tl-cards-sm">{amenityPrefs.map(a => <button key={a.id} type="button" className="tl-pick" aria-pressed={enq.amenities.includes(a.id)} onClick={() => set({ amenities: toggle(enq.amenities, a.id) })}><strong>{a.label}</strong><span>{a.line}</span></button>)}</div>
      <p className="tl-note">Low-deposit options may be available, subject to the property and its disclosed terms. Toliv makes no blanket claim about deposits or fees.</p>
      <Button onClick={() => go('enquire')}>Continue in the enquiry <ArrowRight /></Button></section>

    <section id="how" className="tl-wrap tl-section"><span className="tl-eyebrow">FOUR STEPS</span><h2>How it works.</h2>
      <ol className="tl-steps-list">{howItWorks.map(([t, d], i) => <li key={t}><span>{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></li>)}</ol>
      <h3 className="tl-sub">Arrival, check-in and check-out</h3><div className="tl-cards">{arrivalGuide.map(g => <article key={g.title}><h3>{g.title}</h3><ul>{g.points.map(p => <li key={p}>{p}</li>)}</ul></article>)}</div>
      <p className="tl-fine">Check-in and check-out times are set by each property and confirmed with your stay; none are set here.</p></section>

    <Calculator presetNights={enq.nights} />

    <section id="teams" className="tl-wrap tl-section"><div className="tl-band"><div><span className="tl-eyebrow">RELOCATION &amp; HR TEAMS</span><h2>Arranging stays for a group?</h2><p>Describe the whole requirement once.</p><ul>{hrNeeds.map(n => <li key={n}>{n}</li>)}</ul></div><Button size="lg" onClick={() => start('corporate-group')}>Start a group requirement <ArrowRight /></Button></div></section>

    <section className="tl-wrap tl-section"><span className="tl-eyebrow">WHAT YOU CAN EXPECT</span><h2>Plain commitments, no borrowed proof.</h2><div className="tl-cards">{trustPoints.map(([t, d]) => <article key={t}><h3>{t}</h3><p>{d}</p></article>)}</div></section>

    <FaqSection faqs={customerFaqs} eyebrow={`${customerFaqs.length} QUESTIONS`} title="Customer FAQ." placeholder="Search dates, deposits, extensions…" />
    <Wizard enq={enq} set={set} step={step} setStep={setStep} />

    <section className="tl-wrap tl-final"><h2>Own a space in Bengaluru?</h2><p>See how owners offer vacant beds, rooms and flats for 3–28 night stays.</p><Button asChild variant="outline" size="lg"><Link to="/for-owners">Toliv for owners <ArrowRight /></Link></Button></section>
    <div className="tl-sticky"><Button className="w-full" size="lg" onClick={() => go('enquire')}>Find my stay <ArrowRight /></Button></div>
  </div>;
}

function Calculator({ presetNights }: { presetNights: string }) {
  const [rate, setRate] = useState(''); const [n, setN] = useState('7'); const [units, setUnits] = useState('1'); const [budget, setBudget] = useState('');
  useEffect(() => { if (presetNights) setN(presetNights); }, [presetNights]);
  const est = stayEstimate({ rate: Number(rate), nights: Number(n), units: Number(units) });
  const gap = est !== null && budget.trim() ? budgetGap(est, Number(budget)) : null;
  const nErr = nightsError(Number(n));
  return <section id="calculator" className="tl-wrap tl-section"><span className="tl-eyebrow">AFFORDABILITY ESTIMATE</span><h2>Work out a rough total.</h2>
    <div className="tl-calc"><div>
      <label className="tl-field">Estimated nightly rate (₹ per bed or unit)<Input type="number" inputMode="numeric" min="1" value={rate} onChange={e => setRate(e.target.value)} placeholder="Enter a rate you have in mind" /></label>
      <label className="tl-field">Nights ({stayConfig.minimumNights}–{stayConfig.maximumNights})<Input type="number" inputMode="numeric" min={stayConfig.minimumNights} max={stayConfig.maximumNights} step="1" value={n} onChange={e => setN(e.target.value)} aria-invalid={!!nErr} /></label>
      <div className="tl-chips" role="group" aria-label="Quick night presets">{stayConfig.presets.map(p => <button key={p} type="button" className="tl-chip" aria-pressed={n === String(p)} onClick={() => setN(String(p))}>{p}</button>)}</div>
      <label className="tl-field">Beds or units<Input type="number" inputMode="numeric" min="1" max="50" step="1" value={units} onChange={e => setUnits(e.target.value)} /></label>
      <label className="tl-field">Total budget, optional (₹)<Input type="number" inputMode="numeric" min="1" value={budget} onChange={e => setBudget(e.target.value)} /></label></div>
      <div className="tl-result" aria-live="polite"><span>Estimated total</span><strong>{est !== null ? inr(est) : '—'}</strong>
        <p>{nErr ? nErr : !rate ? 'Enter a nightly rate to see an estimate.' : est === null ? 'Check your inputs: a positive rate and 1–50 whole beds or units.' : `${inr(Number(rate))} × ${n} nights × ${units}`}</p>
        {gap && <p>{gap.kind === 'within' ? `Within your budget by ${inr(gap.amount)}.` : `Over your budget by ${inr(gap.amount)}.`}</p>}
        <p className="tl-fine">An estimate from your own numbers: rate × nights × beds or units. Not a Toliv quote; deposits, taxes and utilities are not included.</p></div></div></section>;
}

function Wizard({ enq, set, step, setStep }: { enq: CustomerEnquiry; set: (p: Partial<CustomerEnquiry>) => void; step: number; setStep: (n: number) => void }) {
  const [err, setErr] = useState(''); const [reviewed, setReviewed] = useState(false); const [today, setToday] = useState('');
  useEffect(() => setToday(iso(new Date())), []);
  const upd = (p: Partial<CustomerEnquiry>) => { set(p); setErr(''); setReviewed(false); };
  const move = (n: number) => { setErr(''); setReviewed(false); setStep(n); };
  const next = () => { const e = customerStepError(step, enq); if (e) setErr(e); else move(step + 1); };
  const review = () => { const bad = firstInvalidStep(enq); if (bad === -1) { setErr(''); setReviewed(true); } else { setStep(bad); setReviewed(false); setErr(customerStepError(bad, enq)); } };
  const n = Number(enq.nights);
  return <section id="enquire" className="tl-wrap tl-section"><span className="tl-eyebrow">SIX STEPS</span><h2>Tell us about your stay.</h2>
    <ol className="tl-progress" aria-label="Progress">{customerSteps.map((s, i) => <li key={s} aria-current={i === step ? 'step' : undefined} data-done={i < step}>{i + 1}. {s}</li>)}</ol>
    <div className="tl-form">
      <h3>Step {step + 1} of {customerSteps.length}: {customerSteps[step]}</h3>
      {step === 0 && <div className="tl-cards tl-cards-sm" role="group" aria-label="Who is staying">{personas.map(p => <button key={p.id} type="button" className="tl-pick" aria-pressed={enq.persona === p.id} onClick={() => upd({ persona: p.id })}><strong>{p.label}</strong><span>{p.line}</span></button>)}</div>}
      {step === 1 && <><label className="tl-field">Check-in date<Input type="date" min={today} value={enq.checkIn} onChange={e => upd({ checkIn: e.target.value })} /></label>
        <label className="tl-field">Number of nights ({stayConfig.minimumNights}–{stayConfig.maximumNights})<Input type="number" inputMode="numeric" step="1" value={enq.nights} onChange={e => upd({ nights: e.target.value })} /></label>
        <div className="tl-chips" role="group" aria-label="Night presets">{stayConfig.presets.map(p => <button key={p} type="button" className="tl-chip" aria-pressed={enq.nights === String(p)} onClick={() => upd({ nights: String(p) })}>{p} nights</button>)}</div>
        {enq.checkIn && !nightsError(n) && <p className="tl-fine">Check-out: {addNights(enq.checkIn, n)}</p>}</>}
      {step === 2 && <><div className="tl-chips" role="group" aria-label="Preferred areas">{[...areas.map(a => a.name), flexibleArea].map(a => <button key={a} type="button" className="tl-chip" aria-pressed={enq.areas.includes(a)} onClick={() => upd({ areas: a === flexibleArea ? (enq.areas.includes(a) ? [] : [a]) : toggle(enq.areas.filter(x => x !== flexibleArea), a) })}>{a}</button>)}</div>
        <label className="tl-field">Office or college, optional<Input value={enq.anchor} maxLength={120} onChange={e => upd({ anchor: e.target.value })} placeholder="Name or landmark you need to be near" /></label></>}
      {step === 3 && <><div className="tl-cards tl-cards-sm" role="group" aria-label="Stay type">{stayTypes.map(t => <button key={t.id} type="button" className="tl-pick" aria-pressed={enq.stayType === t.id} onClick={() => upd({ stayType: t.id })}><strong>{t.label}</strong><span>{t.line}</span></button>)}</div>
        <label className="tl-field">Number of guests<Input type="number" inputMode="numeric" min="1" max="50" step="1" value={enq.guests} onChange={e => upd({ guests: e.target.value })} /></label></>}
      {step === 4 && <><p className="tl-fine">Everything on this step is optional.</p><label className="tl-field">Nightly budget, optional (₹)<Input type="number" inputMode="numeric" value={enq.budget} onChange={e => upd({ budget: e.target.value })} /></label>
        <div className="tl-chips" role="group" aria-label="Amenity preferences">{amenityPrefs.map(a => <button key={a.id} type="button" className="tl-chip" aria-pressed={enq.amenities.includes(a.id)} onClick={() => upd({ amenities: toggle(enq.amenities, a.id) })}>{a.label}</button>)}</div>
        <div className="tl-chips" role="group" aria-label="Deposit preference">{depositPrefs.map(d => <button key={d} type="button" className="tl-chip" aria-pressed={enq.deposit === d} onClick={() => upd({ deposit: enq.deposit === d ? '' : d })}>{d}</button>)}</div></>}
      {step === 5 && <><label className="tl-field">Your name<Input value={enq.name} maxLength={80} autoComplete="name" onChange={e => upd({ name: e.target.value })} /></label>
        <label className="tl-field">Email or mobile number<Input value={enq.contact} maxLength={255} onChange={e => upd({ contact: e.target.value })} /></label>
        <label className="tl-field">Notes, optional<Input value={enq.notes} maxLength={500} onChange={e => upd({ notes: e.target.value })} /></label>
        <p className="tl-fine">These details are only used in the summary on your device. Nothing is submitted.</p></>}
      {err && <p role="alert" className="tl-error">{err}</p>}
      <div className="tl-form-actions">{step > 0 && <Button variant="outline" onClick={() => move(step - 1)}><ArrowLeft />Back</Button>}
        {optionalSteps.includes(step) && <Button variant="ghost" onClick={() => { set({ budget: '', amenities: [], deposit: '' }); move(step + 1); }}>Skip</Button>}
        {step < 5 ? <Button onClick={next}>Continue <ArrowRight /></Button> : <Button onClick={review}>Review my enquiry</Button>}</div>
      {step === 5 && reviewed && <SummaryPanel rows={customerSummaryRows(enq)} text={customerSummaryText(enq)} filename="toliv-stay-enquiry.txt" />}
    </div></section>;
}
