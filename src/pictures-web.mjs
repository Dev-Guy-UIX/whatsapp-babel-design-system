/* Phones read these pictures with require. The browser needs their addresses instead. */
const at = file => ({ uri: '/native/' + file })
export const art = { bubbles: at('art/bubbles.png'), languages: at('art/languages.png'), notYet: at('art/not-yet.png') }
export const photos = { balcony: at('media/balcony.jpg'), birthday: at('media/birthday.jpg'), demoSpec: at('media/demo-spec.jpg'), hug: at('media/hug.png'), meet: at('media/meet.jpg'), panel1: at('media/panel-1.jpg'), panel2: at('media/panel-2.jpg'), panel3: at('media/panel-3.jpg'), panel4: at('media/panel-4.jpg'), solarKit: at('media/solar-kit.jpg') }
