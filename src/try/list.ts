/* What the overview needs from the scenarios, without loading them. */
const at = (file: string) => `/native/people/${file}.jpg`
export const list = [
  { id: 'discovery', title: 'Babel introduces itself', languages: 'Spanish', picture: '/native/people/marcos.png' },
  { id: 'class', title: 'The deadline you almost missed', languages: 'Arabic', picture: at('bms') },
  { id: 'couple', title: 'A voice you miss', languages: 'French', picture: at('amara') },
  { id: 'team', title: 'When Babel is not sure', languages: 'Spanish', picture: at('product-squad') },
  { id: 'family', title: 'A language phones forget', languages: 'Lingala and French', picture: '/native/people/nzuzi.png' },
  { id: 'field', title: 'Three languages, one decision', languages: 'Arabic, French and Swahili', picture: at('field-team') },
  { id: 'business', title: 'A deal in voice notes', languages: 'Mandarin', picture: at('wei') },
  { id: 'fans', title: 'Two hundred messages, six languages', languages: 'Portuguese, French, Turkish, Japanese', picture: at('var-room') }
]
