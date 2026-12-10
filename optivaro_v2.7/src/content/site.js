/**
 * site.js — alle Texte der öffentlichen Website an einer Stelle.
 * Hier anpassen, ohne die Seiten selbst anfassen zu müssen.
 */

// Auswahl im Anmeldeformular ("Was interessiert Sie?").
// id: kurz, ohne Leerzeichen — wird auch für Kampagnen-Links verwendet:
//   https://optivaro.at/anmelden/energie  → "Strom & Gas" ist vorausgewählt
export const INTERESTS = [
  { id: 'energie',     label: 'Strom & Gas' },
  { id: 'versicherung', label: 'Versicherungen' },
  { id: 'sammelklage', label: 'Sammelklage Kreditgebühren' },
  { id: 'beratung',    label: 'Allgemeine Beratung' },
  { id: 'sonstiges',   label: 'Sonstiges' },
]

// Nur im Kontaktformular zusätzlich wählbar
export const CONTACT_ONLY_INTERESTS = [
  { id: 'datenschutz', label: 'Datenschutz-Anfrage' },
]

export const ABOUT = {
  title: 'Wer wir sind',
  text: [
    'Optivaro ist ein österreichisches Unternehmen mit Sitz in Wien. Wir beraten Privatpersonen und Betriebe persönlich und bringen sie mit den passenden Partnern zusammen.',
    'Sie melden sich an, wir rufen Sie zurück und besprechen Ihr Anliegen in Ruhe. Erst dann entscheiden Sie, ob Sie weitermachen wollen.',
  ],
}

export const VALUES = [
  { title: 'Persönlich', text: 'Ein fixer Ansprechpartner statt Callcenter. Wir melden uns selbst bei Ihnen.' },
  { title: 'Ehrlich', text: 'Wir sagen offen, was sich für Sie lohnt und was nicht.' },
  { title: 'Unverbindlich', text: 'Die Anmeldung und das Erstgespräch sind kostenlos und ohne Verpflichtung.' },
]

// Partner — Name und optional ein Logo aus /public (z. B. '/partner/verbund.png')
export const PARTNERS = [
  { name: 'VERBUND', logo: '' },
  { name: 'Montana Energie', logo: '' },
]

export const CONTACT = {
  email: 'office@optivaro.at',
  company: 'Optivaro Management e.U.',
  country: 'Österreich',
}
