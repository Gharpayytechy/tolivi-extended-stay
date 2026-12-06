/** Long customer copy. No prices, times, reviews or statistics: Toliv states only what it can stand behind. */
export const comparison: { row: string; hotel: string; toliv: string; lease: string }[] = [
  { row: 'Length of stay', hotel: 'Usually booked night by night', toliv: '3 to 28 nights, chosen up front', lease: 'Commonly 11 months or longer' },
  { row: 'Furnishing', hotel: 'Furnished room', toliv: 'Furnished, set up for living', lease: 'Often unfurnished or part-furnished' },
  { row: 'Space to live', hotel: 'A room; kitchens are uncommon', toliv: 'Depends on stay type, from a bed to a whole flat', lease: 'A full home you set up yourself' },
  { row: 'Commitment', hotel: 'Low', toliv: 'Only the nights you confirm', lease: 'Lock-in period and notice are typical' },
  { row: 'Paperwork', hotel: 'ID at check-in', toliv: 'Terms disclosed before you confirm', lease: 'Rental agreement and move-in formalities' },
  { row: 'Best when', hotel: 'You need a night or two', toliv: 'You need weeks, not nights or years', lease: 'You know where you are settling' },
];

export const howItWorks: [string, string][] = [
  ['Tell us', 'Share who is staying, your dates, area, stay type and what matters to you.'],
  ['Match options', 'Toliv looks for furnished stays that fit your requirement. Options depend on what is genuinely available.'],
  ['Confirm details', 'Review the rate, deposit, inclusions and house rules for a specific property before you commit.'],
  ['Check in', 'Arrive with the confirmed details in hand and settle in for the nights you booked.'],
];

export const arrivalGuide: { title: string; points: string[] }[] = [
  { title: 'Before you arrive', points: ['Ask for the exact address and directions once your stay is confirmed.', 'Check which ID the property needs and carry it.', 'Confirm the arrival window with the property; Toliv does not set one time for all stays.', 'Share your expected arrival time, especially for late arrivals.'] },
  { title: 'At check-in', points: ['Walk through the room and note anything that is not as described.', 'Confirm what is included: linen, WiFi details, kitchen use, cleaning.', 'Ask how to reach someone if something stops working.', 'Keep a copy of the terms you agreed to.'] },
  { title: 'At check-out', points: ['Confirm the check-out time with the property beforehand.', 'Return keys or access cards as instructed.', 'Do a short walkthrough together where possible.', 'Ask when and how any refundable deposit is returned, as per the disclosed terms.'] },
];

export const hrNeeds: string[] = [
  'Several guests arriving on the same or staggered dates',
  'A mix of stay types, from shared beds to entire flats',
  'Areas close to one office, campus or project site',
  'One point of contact for the whole requirement',
  'Invoicing and policy needs you want to raise early',
];

export const trustPoints: [string, string][] = [
  ['No invented reviews', 'Toliv is new. You will not see star ratings, testimonials or guest counts here until they are real.'],
  ['No listings we cannot stand behind', 'This site shows no properties, photos or prices. Options are shared only after they are checked against your dates.'],
  ['Terms before commitment', 'Rate, deposit, inclusions, house rules and cancellation terms should be disclosed for a specific property before you confirm.'],
  ['Your enquiry stays with you', 'The enquiry on this page builds a summary on your device. It is not submitted, stored or shared.'],
];

export const faqCategories = ['Dates', 'Prices', 'Deposits', 'Amenities', 'Booking', 'Cancellations', 'Guests', 'Extensions', 'Support'] as const;
export const customerFaqs: { cat: typeof faqCategories[number]; q: string; a: string }[] = [
  { cat: 'Dates', q: 'How long can I stay with Toliv?', a: 'Toliv stays run from 3 to 28 nights, inclusive.' },
  { cat: 'Dates', q: 'Can I stay for fewer than 3 nights?', a: 'No. The shortest Toliv stay is 3 nights. For one or two nights a hotel is usually the better fit.' },
  { cat: 'Dates', q: 'Can I stay for more than 28 nights?', a: 'A single Toliv stay runs up to 28 nights. If you need longer, say so in your enquiry notes so it can be discussed.' },
  { cat: 'Dates', q: 'What if my dates are not fixed yet?', a: 'Enter your best estimate. Dates are only final once a specific property confirms them.' },
  { cat: 'Dates', q: 'How far ahead should I enquire?', a: 'As early as you know your dates. Availability depends on each property and cannot be promised in advance.' },
  { cat: 'Prices', q: 'What does a Toliv stay cost?', a: 'There is no single price. Rates depend on the property, stay type, dates and length of stay, and are confirmed for a specific option.' },
  { cat: 'Prices', q: 'Is the calculator a quote?', a: 'No. It multiplies the nightly rate, nights and beds or units that you enter. It is an estimate for planning, not an offer from Toliv.' },
  { cat: 'Prices', q: 'Is Toliv cheaper than a hotel or a lease?', a: 'Toliv does not claim that. The right choice depends on your dates, stay type and what is included. Compare confirmed totals.' },
  { cat: 'Prices', q: 'Are taxes and utilities included?', a: 'That depends on the property. Ask for the full amount, including any taxes and metered utilities, before you confirm.' },
  { cat: 'Prices', q: 'Why do you ask for my budget?', a: 'It is optional and helps narrow options. A budget is a preference; it does not set or guarantee a rate.' },
  { cat: 'Deposits', q: 'Is there a security deposit?', a: 'Deposits depend on the property. Any deposit and its refund terms should be disclosed before you confirm.' },
  { cat: 'Deposits', q: 'Are low-deposit stays available?', a: 'Low-deposit options may be available, subject to the property and its disclosed terms. You can state this preference in your enquiry.' },
  { cat: 'Deposits', q: 'When is a deposit returned?', a: 'Refund timing and deductions follow the terms disclosed for that property. Ask for them in writing.' },
  { cat: 'Deposits', q: 'Does Toliv charge a booking fee?', a: 'This page makes no blanket statement about fees. Any charge should be itemised with the confirmed details for your stay.' },
  { cat: 'Amenities', q: 'Are all stays furnished?', a: 'Toliv is built around furnished stays. The exact furnishing differs by property and is confirmed with each option.' },
  { cat: 'Amenities', q: 'Is WiFi included?', a: 'WiFi is property-dependent. If you work online, ask for the connection details before you confirm.' },
  { cat: 'Amenities', q: 'Will I have a kitchen or meals?', a: 'Some properties have kitchens, some provide meals and some have neither. Select the preference in your enquiry.' },
  { cat: 'Amenities', q: 'Is housekeeping or laundry provided?', a: 'Both vary by property, including how often and whether there is a charge.' },
  { cat: 'Amenities', q: 'Can I get parking or a workspace?', a: 'Both depend on the property. Add them as preferences so options can be checked against them.' },
  { cat: 'Booking', q: 'How do I book a stay?', a: 'Start with the enquiry on this page. A stay is only booked when a specific property, dates and terms have been confirmed with you.' },
  { cat: 'Booking', q: 'Does completing the enquiry reserve anything?', a: 'No. It prepares a summary on your device. Nothing is submitted, held or reserved.' },
  { cat: 'Booking', q: 'Can I browse properties on this site?', a: 'No. Toliv does not publish listings here. Options are shared against a real requirement.' },
  { cat: 'Booking', q: 'Can I see a property before confirming?', a: 'Ask for this when options are shared. Whether a visit is possible depends on the property.' },
  { cat: 'Booking', q: 'What should I check before confirming?', a: 'The address, dates, total amount, deposit, inclusions, house rules and cancellation terms for that specific property.' },
  { cat: 'Cancellations', q: 'Can I cancel a confirmed stay?', a: 'Cancellation terms are set for each stay and should be disclosed before you confirm. This page does not set them.' },
  { cat: 'Cancellations', q: 'Will I get a refund if I cancel?', a: 'That depends on the cancellation terms disclosed for your stay. Read them before paying anything.' },
  { cat: 'Cancellations', q: 'What if my plans change before I confirm?', a: 'Nothing is committed until you confirm. Update your requirement and start again.' },
  { cat: 'Cancellations', q: 'What if the property is not as described?', a: 'Raise it at check-in, with photos where you can, so it is recorded straight away.' },
  { cat: 'Guests', q: 'Can couples, families or friends stay together?', a: 'Tell us how many guests are staying. Who a property accepts is confirmed for each option.' },
  { cat: 'Guests', q: 'Are visitors allowed?', a: 'Visitor rules are part of each property’s house rules. Ask before you confirm if this matters to you.' },
  { cat: 'Guests', q: 'What ID will I need?', a: 'Properties normally ask for a government-issued photo ID for each guest. The property confirms what it accepts.' },
  { cat: 'Guests', q: 'Can a company arrange stays for a team?', a: 'Yes. Choose “Corporate group” in the enquiry and describe the dates, guests and areas.' },
  { cat: 'Extensions', q: 'Can I extend my stay?', a: 'You can ask. An extension depends on the property being free and keeps the total within 28 nights.' },
  { cat: 'Extensions', q: 'How early should I ask for an extension?', a: 'As soon as you know. The room may be committed to someone else after your check-out date.' },
  { cat: 'Extensions', q: 'Does the rate stay the same when I extend?', a: 'Not necessarily. Confirm the rate for the extra nights before agreeing.' },
  { cat: 'Extensions', q: 'Can I shorten a stay after check-in?', a: 'That follows the cancellation terms disclosed for your stay.' },
  { cat: 'Support', q: 'How do I contact Toliv?', a: 'The Toliv contact channel is being set up. Until it is live, you can prepare your enquiry and copy or download the summary.' },
  { cat: 'Support', q: 'Is my enquiry sent to anyone?', a: 'No. It is not submitted, stored on a server or shared with any other company.' },
  { cat: 'Support', q: 'Who helps during a stay?', a: 'Ask at check-in who to reach for repairs or questions; each property confirms its own point of contact.' },
  { cat: 'Support', q: 'Does Toliv serve cities other than Bengaluru?', a: 'Toliv is focused on Bengaluru.' },
];
