import { ContactCard, Summary, type BabelState, type Chat, type ChatMessage, type IconName, type Person } from '@/native'
import { people as faces } from '@/native/people'
import { art, photos } from '@/native/pictures'
import { marcosChat } from '@/native/ChatScreen'
import type { ImageSourcePropType } from 'react-native'
import type { Director } from './director'

export type Scenario = {
  id: string
  /** The chat. */
  name: string
  subtitle?: string
  source: ImageSourcePropType
  /** What you will find out, for the card and the top of the page. */
  title: string
  promise: string
  /** Who you are in this chat. */
  you: string
  minutes: number
  languages: string
  time: string
  steps: string[]
  people: Record<string, Person>
  start: { screen?: 'chats'; babel?: BabelState; messages: ChatMessage[]; from?: 'top' | 'bottom' }
  row?: Partial<Chat>
  placeholder?: string
  words?: { from: string; original: string; translating: string; transcription: string; transcribing: string; differ: string; useful: string[]; thanks: string }
  actions: { icon: IconName; label: string; choice?: boolean }[]
  story: (t: Director) => Promise<void>
}

const call = [{ icon: 'phone-outline', label: 'Call', choice: true }, { icon: 'menu-line-vertical-outline', label: 'More' }] as Scenario['actions']
const groupCall = [{ icon: 'chat-groups-outline', label: 'Voice chat' }, { icon: 'menu-line-vertical-outline', label: 'More' }] as Scenario['actions']
const babelButton = '[aria-label="Translate this chat"]', field = '[aria-label="Send"]', microphone = '[aria-label="Record a voice message"]'
const bubble = (id: string) => `[data-testid="${id}"]`
const badge = (id: string) => `[data-testid="${id}"] [aria-label*="Show the original"]`
const secure = (id = 'secure'): ChatMessage => ({ id, notice: { text: 'This chat is now using secure service from Meta to translate text and voice notes.', action: 'Learn more' } })
const encrypted = (id = 'encrypted'): ChatMessage => ({ id, notice: { tone: 'warning', icon: 'padlock-plus-filled', text: 'Message and calls are end-to-end encrypted. Only people in the chat can read, listen to, or share them.', action: 'Learn more' } })
const me = { name: 'You', source: faces.ulrich }
const thumbs: [RegExp, string] = [/thank|great|good|perfect|cool|nice|ok|👍/i, '']

/* ------------------------------------------------------------------ 1 */
const marcos = 'Marcos Enrique @Tesla AI'
const discovery: Scenario = {
  id: 'discovery', name: marcos, subtitle: 'Business Account', source: faces.marcos, title: 'Babel introduces itself',
  promise: 'Marcos writes in Spanish and you do not. See what happens before you have set anything up.',
  you: 'You read English', minutes: 2, languages: 'Spanish', time: '8:00', actions: call,
  steps: ['Open the chat with Marcos', 'Scroll through the chat', 'Decide on the card', 'Read it in your language', 'Answer Marcos', 'Press and hold a message'],
  people: { marcos: { name: marcos, source: faces.marcos }, me },
  start: {
    screen: 'chats', from: 'top',
    messages: [
      ...marcosChat.filter(m => m.id !== 'secure' && m.id !== 'quality'),
      { id: 'finished', from: 'marcos', original: '¿Y ya terminaste con el diseño?', text: 'And have you finished the design yet?', language: 'Spanish', time: '7:52' },
      { id: 'eighty', from: 'me', text: 'So far I’m done at about 80%. Here is what we have learned from people', time: '8:00', status: 'read', reaction: '❤️' },
      { id: 'research', from: 'me', file: { title: '06-05 User Research', details: ['32 pages', '6.5 MB', 'PDF'] }, time: '8:01', status: 'read' }
    ]
  },
  story: async t => {
    t.step(0, 'You have two new messages from Marcos. Press his chat to open it.', { point: `[data-testid="${marcos}"]` })
    await t.until('open')
    t.step(1, 'Marcos writes in Spanish. Scroll down and see how much of it you understand.')
    await t.until('bottom'); await t.wait(500)
    await t.incoming('marcos', { id: 'bien', original: 'Bien hecho, amigo, 👍🏻 sigue con el increíble trabajo que has hecho hasta ahora', text: 'Nice bro, 👍🏻 keep up with the amazing work so far', language: 'Spanish' })
    await t.wait(900)
    let how = false
    const show = () => t.sheet({
      key: 'discovery', caption: 'Marcos messages in Spanish. You speak English.', image: art.languages, imageSize: { width: 200, height: 120 },
      title: 'Read and reply in your own language, Marcos will see his.',
      points: [{ icon: 'padlock-plus-outline', text: 'Private & encrypted' }, { icon: 'phone-smart-check-outline', text: 'Turn off anytime' }, { icon: 'ai-translate-outline', text: 'Translate and transcribe Voice notes' }],
      link: { label: 'How does this work?', onPress: () => { how = true; t.act({ type: 'how' }) } },
      actions: [{ label: 'Customize settings', outlined: true, onPress: () => t.act({ type: 'customize' }) }, { label: 'Start translating', icon: 'ai-translate-outline', onPress: () => t.act({ type: 'enable' }) }]
    })
    await show()
    t.step(2, 'You did nothing, and this card came in. Babel noticed that his language keeps differing from yours. Start translating, or pull the card down to say no.')
    for (;;) {
      const act = await t.until('how', 'customize', 'enable', 'dismiss', 'again', 'on')
      if (act.type === 'how') { t.set({ coach: { at: 2, text: 'Babel compares the language of the chat with the one you read. It offers help once, and only you can say yes. Nothing is translated before that.' } }); continue }
      if (act.type === 'again') { await show(); t.step(2, 'Here it is again. Start translating, or look at the settings first.'); continue }
      if (act.type === 'dismiss') {
        await t.sheet(undefined)
        t.step(2, `You said no, so nothing changed: Marcos stays in Spanish and Babel will not ask again here. Change your mind any time with the small round button above the microphone.${how ? '' : ' Try it now.'}`, { point: babelButton, again: 'Show the card again' })
        continue
      }
      await t.sheet(undefined)
      if (act.type === 'customize') {
        t.set({ screen: 'settings', back: 'chat' })
        t.step(2, 'Here you choose the language you read and whether you see the source of a translation. Go back when you are done.', { point: '[aria-label="Back"]' })
        await t.until('back')
        if (t.state.settings.receive === 'never') { t.set({ screen: 'chat' }); t.step(2, 'You chose Never, so Babel stays silent everywhere. The round button above the microphone still works for this one chat.', { point: babelButton, again: 'Show the card again' }); continue }
      }
      if (act.type !== 'on') { t.set({ screen: 'chat' }); t.babel('loading'); await t.until('on') }
      break
    }
    t.add(secure())
    t.step(3, `Every message is now in English, the voice note too. The green line under a bubble says where it came from. Press “From Spanish” to see what Marcos really wrote.`, { point: badge('bien') })
    await t.until('badge')
    await t.wait(900)
    t.step(4, 'The original is always one press away. Now answer in your own words. Marcos will read it in Spanish.', { say: 'Thank you! I’ll finish the last 20% this week. Do you want to see the prototype before the presentation, or should I bring it on the day?', point: field })
    const said = await t.until('send', 'voice')
    await t.answer(said.text ?? '', [
      [/week|day|when|prototype|see/i, 'marcos', { id: 'answer', original: '¡Perfecto! Me encantaría verlo antes. ¿El jueves te viene bien?', text: 'Perfect! I’d love to see it before. Does Thursday work for you?', language: 'Spanish' }],
      [/\?/, 'marcos', { id: 'answer', original: 'Buena pregunta. Déjame revisarlo y te digo esta tarde.', text: 'Good question. Let me check and tell you this afternoon.', language: 'Spanish' }]
    ], ['marcos', { id: 'answer', original: '¡Qué bien! Cuéntame más cuando puedas 🙌🏽', text: 'Great! Tell me more when you can 🙌🏽', language: 'Spanish' }])
    t.step(5, 'You wrote English, he wrote Spanish, and nobody had to switch. Last one: press and hold his message, then pick a reaction.', { point: bubble('answer') })
    await t.until('react', 'reply', 'original', 'judge')
    await t.wait(700)
    await t.finish(6, 'That is Babel on its first day: it asks once, translates what comes in, and keeps the original close.', [
      [/thursday|jueves|works|yes|sure/i, 'marcos', { original: 'Hecho. El jueves a las 10 entonces.', text: 'Done. Thursday at 10 then.', language: 'Spanish' }],
      [thumbs[0], 'marcos', { original: '¡Gracias a ti, hermano!', text: 'Thank you, brother!', language: 'Spanish' }]
    ], [['marcos', { original: 'Entendido 👌🏽', text: 'Understood 👌🏽', language: 'Spanish' }], ['marcos', { original: 'Jajaja, tienes razón', text: 'Hahaha, you’re right', language: 'Spanish' }]])
  }
}

/* ------------------------------------------------------------------ 2 */
const yara = { name: 'Yara', role: 'Class Rep', source: faces.yara }, omar = { name: 'Omar', source: faces.omar }, layla = { name: 'Layla 💋', source: faces.layla }
const classroom: Scenario = {
  id: 'class', name: 'BMS CS Class of 2027', subtitle: 'Yara, Omar, Layla, Ulrich UiX, +961 71 123 456, +961 76 789 012', source: faces.bms, title: 'The deadline you almost missed',
  promise: 'Your class talks in Arabic. Something about a project changed, and nobody answers you in English.',
  you: 'You read English', minutes: 2, languages: 'Arabic', time: '09:47', actions: groupCall,
  steps: ['Find out what Yara said', 'Turn Babel on yourself', 'Vote in the poll', 'Write to the class', 'React to the good news'],
  people: { yara, omar, layla, me },
  start: {
    messages: [
      { id: 'date', date: 'Wednesday' }, encrypted(),
      { id: 'news', from: 'yara', original: 'Tanbeeh mohem: tam taghyeer maw3ed tasleem mashrou3 el e7sa2 ila el yom, el khamees badalan men el a7ad, tasleemo el bab el akademia.', text: 'Important notice: the statistics project deadline has moved to Thursday instead of Monday at the professor’s request', language: 'Arabic', time: '09:14', reaction: '👍🏻✅', reactions: 25 },
      { id: 'print', from: 'omar', original: 'شكراً يارا، هل التسليم إلكتروني ولا لازم نطبعه؟', text: 'Thanks Yara, is submission online or do we need to print it?', language: 'Arabic', time: '09:16' },
      { id: 'online', from: 'yara', reply: { name: 'Omar', text: 'Thanks Yara, is submission online or do we need to print it?', original: 'شكراً يارا، هل التسليم إلكتروني ولا لازم نطبعه؟' }, original: 'La adri mata bel dhabt, laken el tasleem 2abl el sa3a 11 masa2an.', text: 'Online only, upload it to the platform before 11pm', language: 'Arabic', time: '09:18' },
      { id: 'hey', from: 'me', text: 'Hello everyone 👋🏽', time: '09:40', status: 'read' },
      { id: 'deadline', from: 'me', text: 'hey does anyone know if the deadline moved 😶', time: '09:45', status: 'read' },
      { id: 'guys', from: 'me', text: 'Guys? …', time: '09:46', status: 'read' }
    ]
  },
  row: { by: 'You', preview: 'Guys? …', time: '09:46', status: 'read' },
  story: async t => {
    t.step(0, 'You asked if the deadline moved and nobody answered. The answer is already here, but in Arabic. Press the small round button above the microphone.', { point: babelButton })
    await t.until('ask', 'on')
    t.step(1, 'Babel asks first, because this changes every message in the chat. Nobody else in the group sees any difference.', { point: '[role=alertdialog] [role=button]:last-child' })
    for (;;) { const act = await t.until('on', 'cancel'); if (act.type === 'on') break; t.step(1, 'Nothing changed. Press the round button when you are ready.', { point: babelButton }) }
    t.add(secure()); await t.wait(600)
    t.step(2, 'Thursday, online, before 11pm. That was close. Yara is now asking the class something. Read it and vote.')
    await t.incoming('yara', { id: 'poll', poll: { original: 'Law7at tofaddeloon b gam3a marg3eya 3amma?', question: 'Best time for a group review session?', options: [{ id: 'a', label: 'Tuesday 6pm', original: 'El thalatha 6', votes: 32 }, { id: 'b', label: 'Wednesday 7pm', original: 'El arbe3a 7', votes: 12 }, { id: 'c', label: 'Thursday after class', original: 'El khamees ba3d el sa3a', votes: 7 }] }, original: '', language: 'Arabic' })
    t.set({ coach: { ...t.state.coach, point: '[role=radio]' } })
    await t.until('vote'); await t.wait(700)
    t.step(3, 'Polls are translated with their answers, and your vote counts like everybody else’s. Tell the class what you think.', { say: 'voted Tuesday, that’s the only night I don’t have another class running late', point: field })
    const said = await t.until('send', 'voice')
    await t.answer(said.text ?? '', [
      [/tuesday|voted|night/i, 'yara', { id: 'see', original: 'تمام، الثلاثاء فائز على كل حال، نشوفك هناك', text: 'Good, Tuesday’s winning anyway, see you there', language: 'Arabic' }],
      [/deadline|project|print|finish/i, 'layla', { id: 'see', original: 'لحظة، خلصته فعلاً؟؟ علمني أسرارك 😩', text: 'Wait you already finished it?? Teach me your ways 😩', language: 'Arabic' }]
    ], ['omar', { id: 'see', original: 'معك حق، خلينا نشوف مين رح يجي', text: 'You’re right, let’s see who is coming', language: 'Arabic' }])
    await t.incoming('yara', { id: 'event', event: { title: 'Group Assignment Review', description: 'Tuesday, 6:00pm\nLibrary, Campus Floor 2\n40 going', actions: ['Respond'] } }, { typing: 900 })
    t.step(4, 'You are part of the conversation now. Press and hold a message and react to it.', { point: bubble('see') })
    await t.until('react', 'reply', 'judge'); await t.wait(600)
    await t.finish(5, 'One press turned a group you were locked out of into one you take part in. Everyone else kept writing Arabic.', [
      [/results|exam|mark/i, 'yara', { original: 'النتائج بكرا إن شاء الله', text: 'The results come tomorrow, hopefully', language: 'Arabic' }], [thumbs[0], 'omar', { original: 'بالتوفيق للجميع 🙏🏽', text: 'Good luck everyone 🙏🏽', language: 'Arabic' }]
    ], [['layla', { original: 'هههه صح', text: 'Haha true', language: 'Arabic' }], ['omar', { original: 'تمام، اتفقنا', text: 'Alright, agreed', language: 'Arabic' }]])
  }
}

/* ------------------------------------------------------------------ 3 */
const amara = 'Amara My Love ❤️💞'
const couple: Scenario = {
  id: 'couple', name: amara, subtitle: 'Online', source: faces.amara, title: 'A voice you miss',
  promise: 'You are Marcos. You think in Italian, Amara in French. Listen to her, then answer with your own voice.',
  you: 'You are Marcos and read Italian', minutes: 2, languages: 'French', time: '21:32', placeholder: 'Messaggio',
  actions: [{ icon: 'video-outline', label: 'Video call' }, { icon: 'phone-outline', label: 'Call' }, { icon: 'menu-line-vertical-outline', label: 'More' }],
  words: { from: 'Dal', original: 'originale', translating: 'Traduzione...', transcription: 'Trascrizione AI', transcribing: 'Trascrizione...', differ: 'La traduzione può variare', useful: ['Questa trascrizione è ', 'utile', ' o ', 'non utile'], thanks: 'Grazie. Aiuta la prossima.' },
  steps: ['Listen to Amara', 'Read it in her words', 'Record your answer', 'Read what she sends back'],
  people: { amara: { name: amara, source: faces.amara }, me: { name: 'Marcos', source: faces.marcosCafe } },
  start: {
    babel: 'on',
    messages: [
      { id: 'date', date: 'Oggi' },
      { id: 'encrypted', notice: { tone: 'warning', icon: 'padlock-plus-filled', text: 'I messaggi e le chiamate sono end-to-end. Solo le persone nella chat possono leggerli, ascoltarli o condividerli.' } },
      { id: 'secure', notice: { text: 'Questa chat sta ora utilizzando un servizio sicuro di Meta per tradurre testi e note vocali.' } },
      { id: 'miss', from: 'amara', original: 'Tu me manques tellement ce soir, j’aimerais que tu sois là', text: 'Mi manchi così tanto stasera, vorrei che tu fossi qui', language: 'Francese', time: '21:14' },
      { id: 'too', from: 'me', text: 'Mi manchi anche tu, oggi è sembrato interminabile senza di te', time: '21:16', status: 'read', reaction: '❤️' },
      { id: 'trip', from: 'amara', voice: { length: 52 }, original: 'Je n’arrête pas de penser au voyage qu’on a prévu pour décembre, je suis tellement excitée que je n’arrive pas à dormir. Tu crois que tes parents vont vraiment m’aimer, ou je m’inquiète encore pour rien ?', text: 'Non riesco a smettere di pensare al viaggio che abbiamo programmato per dicembre, sono così emozionata che non riesco a dormire, pensi che i tuoi genitori mi ameranno davvero o mi sto preoccupando di nuovo per niente?', language: 'Francese', time: '21:31' }
    ]
  },
  row: { preview: 'Messaggio vocale (0:52)', previewIcon: 'microphone-filled', time: '21:31', unread: 1 },
  story: async t => {
    t.step(0, 'Amara cannot sleep and sent a voice note. Press play. You hear her own voice, and read it in Italian while it plays.', { point: `${bubble('trip')} [aria-label="Play"]` })
    await t.until('play'); await t.wait(1600)
    t.step(1, 'Some things are better in her words. Press “Dal Francese” under the voice note to read the French.', { point: badge('trip') })
    await t.until('badge'); await t.wait(1200)
    t.step(2, 'She is worried about meeting your parents. Press the microphone and tell her something. Pause, listen to it, then send. Nothing is really recorded.', { point: microphone })
    const said = await t.until('voice', 'send')
    await t.wait(300)
    t.step(3, said.type === 'voice' ? 'Amara hears your real voice, and reads it in French. Look what she sends back.' : 'She reads it in French. Look what she sends back.')
    await t.incoming('amara', { id: 'better', original: 'Ton français s’améliore tellement… merci, je vais arrêter de m’inquiéter', text: 'Il tuo francese sta migliorando così tanto… grazie, smetterò di preoccuparmi', language: 'Francese' })
    await t.incoming('amara', { id: 'light', photos: { sources: [photos.balcony], label: 'La vista dal balcone al tramonto', height: 300 }, original: 'la lumière ce soir était incroyable, j’aurais voulu que tu la voies en vrai', text: 'la luce stasera era incredibile, avrei voluto che tu la vedessi dal vivo', language: 'Francese' })
    await t.incoming('amara', { id: 'hug', sticker: { source: photos.hug, label: 'Due persone abbracciate' } }, { typing: 700 })
    await t.wait(500)
    await t.finish(4, 'Babel never replaces a voice. It writes under it, so the tone, the pauses and the laugh stay hers.', [
      [/amo|love|❤️|bacio/i, 'amara', { original: 'Je t’aime aussi. Bonne nuit 🥰', text: 'Ti amo anch’io. Buonanotte 🥰', language: 'Francese' }]
    ], [['amara', { original: 'même heure que d’habitude 🥰', text: 'stessa ora del solito 🥰', language: 'Francese' }], ['amara', { original: 'Bonne nuit mon amour', text: 'Buonanotte amore mio', language: 'Francese' }]])
  }
}

/* ------------------------------------------------------------------ 4 */
const carlos = { name: 'Carlos', role: 'PM', source: faces.carlos }, elena = { name: 'Elena 🦋', role: 'Miss Backend', source: faces.elena }, diago = { name: 'Diago', source: faces.diago }
const cache = 'The cache invalidation is happening on the write path, not the read path, so we’re double-flushing'
const team: Scenario = {
  id: 'team', name: 'Product Squad @Tesla AI', subtitle: 'Carlos, Diago, Elena, You', source: faces.productSquad, title: 'When Babel is not sure',
  promise: 'A bug at work, explained in technical Spanish. One translation looks odd, and Babel says so before you act on it.',
  you: 'You read English', minutes: 2, languages: 'Spanish', time: '10:21', actions: groupCall,
  steps: ['Spot the doubtful message', 'Answer Elena directly', 'Judge the translation', 'Pick a time for the demo'],
  people: { carlos, elena, diago, me },
  start: {
    babel: 'on',
    messages: [
      { id: 'date', date: 'Today' }, secure(),
      { id: 'priority', from: 'carlos', original: 'Vale equipo, cambio de prioridad para el sprint: vamos a mover el rediseño del checkout al final, primero atacamos el bug de pagos duplicados que reportó soporte ayer', text: 'Alright team, priority change for the sprint: we’re moving checkout redesign to the end, first we tackle the duplicate payments bug support flagged yesterday', language: 'Spanish', time: '10:02' },
      { id: 'agreed', from: 'elena', original: 'De acuerdo, yo puedo empezar hoy mismo con el fix', text: 'Agreed, I can start the fix today', language: 'Spanish', time: '10:05', reaction: '👍🏽', reactions: 3 },
      { id: 'timeline', from: 'me', text: 'Hey quick question, does this change affect the timeline we discussed Friday', time: '10:09', status: 'read' },
      { id: 'catch', from: 'carlos', reply: { name: 'You', text: 'Hey quick question, does this change affect the timeline we discussed Friday' }, original: 'Buena observación, no, la demo del viernes no se ve afectada, esto va por una vía de hotfix aparte', text: 'Good catch, no Friday’s demo is unaffected, this is a separate hotfix track', language: 'Spanish', time: '10:11' },
      { id: 'cache', from: 'elena', original: 'La invalidación de la caché ocurre en la ruta de escritura, no en la de lectura, así que estamos haciendo doble flush', text: cache, language: 'Spanish', time: '10:20', unsure: 'Translation may differ' }
    ]
  },
  row: { by: 'Elena 🦋', preview: cache, time: '10:20', unread: 3 },
  story: async t => {
    t.step(0, 'Elena’s last message has a small warning instead of “From Spanish”. Babel is not sure about the technical words. Press the warning to see what she wrote.', { point: badge('cache') })
    await t.until('badge', 'original', 'hold'); await t.wait(700)
    t.step(1, 'Before you build on it, ask. Press and hold Elena’s message, choose Reply, and check that you understood.', { say: 'just to confirm 🤔\nyou mean the invalidation fires when we write to cache, not when we read from it, right?', point: bubble('cache') })
    for (;;) { const act = await t.until('reply', 'send', 'voice'); if (act.type !== 'reply') break; t.set({ coach: { ...t.state.coach, text: 'Her message now sits on top of your text, so she knows what you mean. Write your question and send it.', point: field } }) }
    await t.incoming('elena', { id: 'exactly', original: 'Exacto, perdona, seguramente se leyó un poco confuso', text: 'Exactly, sorry that probably read a little garbled', language: 'Spanish' })
    t.step(2, 'So the translation was right after all. Press and hold her technical message again and choose Correct translation. That is how Babel learns.', { point: bubble('cache') })
    const verdict = await t.until('judge')
    if (verdict.value === 'correct') t.change('cache', { unsure: undefined })
    await t.wait(900)
    t.step(3, verdict.value === 'correct' ? 'The warning is gone. Now Carlos needs a time for the demo.' : 'Noted. Someone who knows both languages can look at it. Now Carlos needs a time for the demo.')
    await t.incoming('carlos', { id: 'poll', poll: { original: '¿preferís el demo del viernes a las 10am, 1pm o 8pm?', question: 'Prefer Friday’s demo at 10am, 1pm or 8pm?', options: [{ id: 'a', label: '10 am', votes: 5 }, { id: 'b', label: '1 pm', votes: 4 }, { id: 'c', label: '8 pm', votes: 1 }] }, original: '', language: 'Spanish' })
    t.set({ coach: { ...t.state.coach, point: '[role=radio]' } })
    await t.until('vote'); await t.wait(500)
    t.add({ from: 'me', file: { image: photos.demoSpec, title: 'Updated Demo Spec Document', details: ['8 pages', '750 KB', 'PDF'] }, time: t.time(), status: 'read' })
    await t.finish(4, 'A wrong word costs a day at work. Babel shows doubt in plain words, keeps the original close, and lets you decide.', [
      [/friday|demo|time/i, 'carlos', { original: 'Perfecto, el viernes lo cerramos', text: 'Perfect, we’ll close it on Friday', language: 'Spanish' }], [/cache|bug|fix/i, 'elena', { original: 'Subo el fix antes de comer', text: 'I’ll push the fix before lunch', language: 'Spanish' }]
    ], [['carlos', { original: 'Genial, gracias a todos', text: 'Great, thanks everyone', language: 'Spanish' }], ['diago', { original: 'Lo reviso ahora', text: 'I’ll review it now', language: 'Spanish' }]])
  }
}

/* ------------------------------------------------------------------ 5 */
const grandma = { name: 'Grandma Nzuzi', source: faces.grandma }, noah = { name: 'Noah', role: 'Mama baby boy', source: faces.noah }, grace = { name: 'Grace', source: faces.grace }, lea = { name: 'Léa', source: faces.lea }
const family: Scenario = {
  id: 'family', name: 'La Grande Famille Nzuzi', subtitle: 'Grace, Grandma Nzuzi, Léa, Noah, You', source: faces.nzuzi, title: 'A language phones forget',
  promise: 'Grandma speaks Lingala, and your phone cannot translate it on its own yet. Choose what happens next.',
  you: 'You read English', minutes: 2, languages: 'Lingala and French', time: '10:32', actions: groupCall,
  steps: ['Turn Babel on', 'Choose for Lingala', 'Listen to Grandma', 'Answer her', 'Celebrate with everyone'],
  people: { grandma, noah, grace, lea, me },
  start: {
    messages: [
      { id: 'date', date: 'Today' }, encrypted(),
      { id: 'recipe', from: 'grandma', voice: { length: 74 }, text: 'My children, _______ I made your grandfather’s recipe today, the one with the peanut sauce, and I thought of all of you eating it together the last time __________ you visited, I miss having you all in my kitchen _________ making noise while I cook', original: '', language: 'Lingala', unsure: 'Hard to hear', time: '10:14', reaction: '🥹🤧😋❤️', reactions: 8 },
      { id: 'heard', from: 'noah', original: 'grand-mère a envoyé un vocal, quelqu’un a écouté?', text: 'grandma sent a voice note, did anyone listen?', language: 'French', time: '10:20' },
      { id: 'lingala', from: 'lea', original: 'non g pas compris c’était en lingala je crois', text: 'no I didn’t understand, I think it was in Lingala', language: 'French', time: '10:24' },
      { id: 'later', from: 'grace', original: 'Je l’écouterai plus tard et je vous dis ce qu’elle a dit', text: 'I’ll listen to it later and tell you what she said', language: 'French', time: '10:30' }
    ]
  },
  row: { by: 'Grandma Nzuzi', preview: 'Voice message (1:14)', previewIcon: 'microphone-filled', time: '10:30', unread: 4 },
  story: async t => {
    t.change('recipe', { phase: 'original' })
    t.step(0, 'Grandma left a voice note in Lingala. Three grandchildren, and nobody understood her. Turn Babel on.', { point: babelButton })
    await t.until('on')
    t.add(secure());
    await t.wait(1000)
    const ask = () => t.sheet({
      key: 'lingala', caption: 'Grandma Nzuzi messages in Lingala. You speak English.', image: art.notYet, imageSize: { width: 114, height: 83 },
      title: 'We don’t currently support full on-device Lingala translation yet.',
      points: [{ icon: 'cloud-outline', text: 'Use secure cloud translation for Lingala instead' }, { icon: 'bell-ring-outline', text: 'Notify me when on-device Lingala is supported' }, { icon: 'chat-outline', text: 'Continue without translation' }],
      link: { label: 'How does this work?', onPress: () => t.act({ type: 'how' }) },
      actions: [{ label: 'Cancel', outlined: true, onPress: () => t.act({ type: 'dismiss' }) }, { label: 'Use secure cloud', icon: 'cloud-outline', outlined: true, onPress: () => t.act({ type: 'cloud' }) }]
    })
    await ask()
    t.step(1, 'The French is translated on your phone. Lingala is not possible there yet, and Babel says it instead of guessing. You decide if a cloud may help.')
    for (;;) {
      const act = await t.until('cloud', 'dismiss', 'how', 'again', 'retry')
      if (act.type === 'cloud') break
      if (act.type === 'how') { t.set({ coach: { at: 1, text: 'On the phone, words never leave it. The secure cloud is used for this chat only, and only after you say yes.' } }); continue }
      if (act.type === 'again' || act.type === 'retry') { await ask(); continue }
      await t.sheet(undefined); t.change('recipe', { phase: 'unavailable' })
      t.step(1, 'That is fine too. French stays translated, and Grandma’s message says “Translation unavailable” so you know it was not skipped by mistake.', { again: 'Ask me again' })
    }
    await t.sheet(undefined)
    t.add({ notice: { text: 'Translations in this chat now use WhatsApp’s secure cloud service instead of your phone.', icon: 'cloud-outline', action: 'Learn more' } })
    t.step(2, 'Go up to Grandma’s voice note and press play. The gaps are words that were hard to hear. Babel leaves them open.', { point: `${bubble('recipe')} [aria-label="Play"]` })
    await t.translate('recipe')
    await t.until('play'); await t.wait(1500)
    await t.incoming('noah', { id: 'soup', original: 'Grand ma’a, je rêve encore de cette soupe d’arachide, donne-moi la recette s’il te plaît 😭🤲🏽', text: 'Grand ma’a, I’m still dreaming of that groundnut soup, please give me the recipe 😭🤲🏽', language: 'French' })
    await t.incoming('grace', { original: 'Elle va te dire de venir la regarder faire, elle ne donne jamais la recette complète 😂', text: 'She’ll tell you that you have to come watch her make it, she never actually gives out the full recipe 😂', language: 'French' })
    t.step(3, 'The whole family is in the same conversation again. Write something to Grandma. She will read it in Lingala.', { say: 'Grandma, I can almost smell it from here. When can I come and learn it from you?', point: field })
    await t.until('send', 'voice')
    await t.incoming('grandma', { id: 'hands', voice: { length: 15 }, text: 'She’s right, some things you have to learn with your hands, not with words', original: '', language: 'Lingala' })
    await t.incoming('grandma', { id: 'birthday', voice: { length: 38 }, text: 'My birthday is Saturday, I know you’re all busy, don’t make a fuss, I just wanted to say I’m thinking of all of you', original: '', language: 'Lingala', reaction: '🎉❤️🎂', reactions: 9 })
    await t.incoming('grace', { id: 'poster', photos: { sources: [photos.birthday], label: 'Invitation for Grandma Nzuzi’s 85th birthday', height: 264 }, original: 'Maman ne nous dis pas de ne rien faire, on prépare déjà quelque chose 😊', text: 'Mom don’t tell us not to make a fuss, we’re already planning something 😊', language: 'French' })
    await t.incoming('grace', { id: 'event', event: { title: 'Grand-mère’s Birthday Video Call 🎂', description: 'Saturday, 10 am', actions: ['Respond'] } }, { typing: 700 })
    t.step(4, 'She turns 85 on Saturday. Press and hold her birthday message, or the invitation, and react.', { point: bubble('poster') })
    await t.until('react', 'send', 'voice'); await t.wait(500)
    await t.finish(5, 'Rare languages fail first, so this moment was designed first: say what is not possible, offer a way, and let people choose.', [
      [/birthday|happy|🎂|🎉/i, 'lea', { original: 'JOYEUX ANNIVERSAIRE MAMIE 🥹🎉🎉', text: 'HAPPY BIRTHDAY GRANDMA 🥹🎉🎉', language: 'French' }]
    ], [['lea', { original: 'Trop hâte de vous voir samedi', text: 'So excited to see you all on Saturday', language: 'French' }], ['noah', { original: 'Je m’occupe du gâteau 🎂', text: 'I’ll take care of the cake 🎂', language: 'French' }]])
  }
}

/* ------------------------------------------------------------------ 6 */
const youssef = { name: 'Youssef', role: 'Field Lead', source: faces.youssef }, claire = { name: 'Claire', role: 'Logistique', source: faces.claire }, baraka = { name: 'Baraka', role: 'Community Liaison', source: faces.baraka }
const field4: Scenario = {
  id: 'field', name: 'Field Team: Sector 4 🌍', subtitle: 'Baraka, Claire, Youssef, You', source: faces.fieldTeam, title: 'Three languages, one decision',
  promise: 'Medicine has to reach a camp today. The facts arrive in Arabic, French and Swahili, and then the network goes.',
  you: 'You coordinate in English', minutes: 2, languages: 'Arabic, French and Swahili', time: '11:08', actions: groupCall,
  steps: ['Find out if the road is safe', 'Give the go-ahead', 'Handle a lost connection', 'Come back online'],
  people: { youssef, claire, baraka, me },
  start: {
    babel: 'on',
    messages: [
      { id: 'date', date: 'Today' }, secure(),
      { id: 'shortage', from: 'youssef', original: 'تم الإبلاغ عن نقص في الإمدادات الطبية في المخيم الشمالي، نحتاج فريق يذهب اليوم', text: 'A shortage of medical supplies has been reported at the northern camp, we need a team to go today', language: 'Arabic', time: '10:41' },
      { id: 'team', from: 'claire', original: 'Je peux envoyer une équipe mais j’ai besoin de confirmation sur l’itinéraire sécurisé d’abord', text: 'I can send a team but I need confirmation on the safe route first', language: 'French', time: '10:44' },
      { id: 'north', from: 'baraka', original: 'Barabara ya kaskazini ina hatari leo, kuna taarifa za mapigano karibu na njia hiyo', text: 'The northern road is dangerous today, there are reports of fighting near that route', language: 'Swahili', time: '11:06' }
    ]
  },
  row: { by: 'Baraka', preview: 'The northern road is dangerous today', time: '11:06', unread: 3 },
  story: async t => {
    t.step(0, 'Three people, three languages, and you read all of them. The northern road is dangerous. Ask for another way.', { say: 'Got it, thank you\nis there a safe alternate route to the north camp today?', point: field })
    for (;;) {
      const act = await t.until('send', 'voice')
      if (act.type === 'voice' || /route|road|way|safe|alternat|other|how|\?/i.test(act.text ?? '')) break
      await t.incoming('claire', { original: 'On a besoin d’un itinéraire avant de partir', text: 'We need a route before we leave', language: 'French' })
      t.set({ coach: { ...t.state.coach, text: 'The team cannot leave without a route. Ask if there is a safe one.' } })
    }
    await t.incoming('baraka', { id: 'east', reply: { name: 'You', text: 'is there a safe alternate route to the north camp today?' }, original: 'Ndiyo, barabara ya mashariki iko wazi, inaongeza kama dakika 40 lakini ni salama', text: 'Yes, the eastern road is clear, it adds about 40 minutes but it’s safe', language: 'Swahili' })
    t.step(1, 'Forty minutes longer, but safe. In a real emergency, check the original too: press “From Swahili”. Then tell the team to go.', { say: 'Perfect, authorizing the supply run via the eastern route now', point: field })
    await t.until('send', 'voice')
    await t.incoming('claire', { original: 'Bien reçu, l’équipe part dans dix minutes', text: 'Copy that, the team leaves in ten minutes', language: 'French' })
    t.add({ id: 'offline', notice: { tone: 'warning', icon: 'wifi-off-outline', text: 'You’re offline. Translation will resume automatically when you’re back online.' } })
    t.step(2, 'The network is weak out here. A message still gets through, but its translation does not. Press “Translation unavailable” on it.')
    await t.incoming('baraka', { id: 'confirmed', original: 'Njia ya mashariki imethibitishwa kuwa salama kwa leo', text: 'The eastern route is confirmed safe for today', language: 'Swahili' }, { keep: 'unavailable' })
    t.set({ coach: { ...t.state.coach, point: `${bubble('confirmed')} [aria-label*="unavailable"]` } })
    await t.until('retry')
    await t.sheet({
      key: 'unavailable', image: art.notYet, imageSize: { width: 114, height: 83 }, title: 'Why translation may be unavailable',
      points: [{ icon: 'translate-outline', text: 'The language isn’t fully supported yet on your device or through secure cloud translation' }, { icon: 'message-outline', text: 'The message was too short or unclear for us to confidently detect its language' }, { icon: 'wifi-off-outline', text: 'A temporary connection or service issue is preventing translation right now' }, { icon: 'phone-smart-check-outline', text: 'You can always turn off translation in settings' }],
      actions: [{ label: 'OK', onPress: () => t.act({ type: 'ok' }) }]
    })
    t.step(3, 'Babel tells you why, and never hides the message. Here it is the connection. Press OK.')
    await t.until('ok', 'dismiss'); await t.sheet(undefined)
    t.set({ coach: { at: 3, text: 'Nothing to do now. Watch what happens when the signal is back.' } })
    await t.wait(1800)
    t.change('offline', { notice: { text: 'You’re back online. Translation has resumed.', icon: 'wifi-outline' } })
    await t.wait(500); await t.translate('confirmed'); await t.wait(600)
    await t.finish(4, 'The message came first, the reason second, the translation as soon as it could. Under pressure, that order matters.', [
      [/arriv|there|camp|status|update/i, 'youssef', { original: 'الفريق وصل نصف الطريق، كل شيء هادئ', text: 'The team is halfway there, everything is calm', language: 'Arabic' }]
    ], [['claire', { original: 'Je vous tiens au courant', text: 'I’ll keep you posted', language: 'French' }], ['baraka', { original: 'Sawa, niko hapa', text: 'Okay, I’m here', language: 'Swahili' }]])
  }
}

/* ------------------------------------------------------------------ 7 */
const number = '+86 138 0013 8000'
const business: Scenario = {
  id: 'business', name: number, subtitle: 'Business Account', source: faces.wei, title: 'A deal in voice notes',
  promise: 'A supplier you have never met only sends voice notes, in Mandarin. There is money in every sentence.',
  you: 'You buy solar panels, in English', minutes: 3, languages: 'Mandarin', time: '14:06', actions: call,
  steps: ['Decide if you know this person', 'Read the price', 'Close the deal', 'Try a failed translation again'],
  people: { wei: { name: number, source: faces.wei }, me },
  start: {
    babel: 'on',
    messages: [{ id: 'date', date: 'Today' }, secure()]
  },
  row: { preview: 'Voice message (0:44)', previewIcon: 'microphone-filled', time: '14:05', unread: 2 },
  story: async t => {
    const card = (added: boolean) => added
      ? { id: 'card', node: undefined, notice: { tone: 'neutral' as const, text: `${number} is now in your contacts.` } }
      : { id: 'card', node: <ContactCard title={number} nickname="~ Wei_GZ_Trading" source={faces.wei} groups={{ count: 2, name: 'Made in CHINA For Exports ✈️🚢' }} onAdd={() => t.act({ type: 'add' })} onBlock={() => t.act({ type: 'block' })} /> }
    t.set({ messages: [t.state.messages[0], t.state.messages[1], card(false), { id: 'price', from: 'wei', voice: { length: 44 }, original: '你好，想确认一下订单的情况。因为运费上涨，现在单价比上次贵了两美元。五百件你还可以吗，还是想调整一下？', text: 'Hi, wanted to check in on the order — with shipping costs up, the price is now two dollars more per unit than last time. Are you still good with five hundred units, or would you like to adjust?', language: 'Mandarin', time: '14:05' }] })
    t.step(0, 'A number you have not saved. The card shows what you have in common before you trust them. Press Add if you want to go on.', { point: `${bubble('card')} [role=button]:last-child` })
    for (;;) { const act = await t.until('add', 'block', 'send', 'voice'); if (act.type !== 'block') break; t.set({ coach: { ...t.state.coach, text: 'A good reflex with strangers. For this story Wei is a real supplier, so press Add to go on.' } }) }
    t.change('card', card(true)); await t.wait(500)
    t.step(1, 'Nobody can listen to Mandarin in a meeting, and now you do not have to. Read what changed about the price, then answer.', { say: 'Got it, Thanks for the heads up! 500 units still works for me at the new price.', point: field })
    const said = await t.until('send', 'voice')
    await t.answer(said.text ?? '', [[/expensive|too much|lower|cheap|discount|no\b/i, 'wei', { id: 'offer', voice: { length: 18 }, original: '我理解。如果月底前下单，我可以给你总价百分之五左右的折扣。', text: 'I understand. If you order before the end of the month, I can offer about 5% off the total.', language: 'Mandarin' }]],
      ['wei', { id: 'offer', voice: { length: 18 }, original: '太好了，我来确认。另外，如果月底前下单，我可以给一点折扣，总价大约减百分之五。', text: 'Great, I’ll get that confirmed. Also — if you order before the end of the month, I can offer a small discount, about 5% off the total.', language: 'Mandarin' }])
    await t.incoming('wei', { id: 'panels', photos: { sources: [photos.panel1, photos.panel2, photos.panel3, photos.panel4], more: 4, label: 'Solar panels and their parts' } }, { typing: 700 })
    await t.incoming('wei', { id: 'kit', photos: { sources: [photos.solarKit], label: 'The folding solar kit', video: '0:10' }, original: '这是另一个。我认为它充分详细地描述了产品的情况。', text: 'This is another one. I think it fully details how the product is.', language: 'Mandarin' })
    t.step(2, 'Five percent off, and pictures of the goods. Say yes, or ask for more units.', { say: 'That’s a great deal, let’s lock that in — sending the deposit today.', point: field })
    const deal = await t.until('send', 'voice')
    await t.answer(deal.text ?? '', [[/750|more|units/i, 'wei', { original: '好的，我准备一份报价，你准备好的时候就可以用。', text: 'Sounds good, I’ll prepare a quote so it’s ready when you are', language: 'Mandarin' }]], ['wei', { voice: { length: 19 }, original: '好的，我一个小时内把发票发给你。', text: 'Perfect, I’ll send the invoice within the hour.', language: 'Mandarin' }])
    await t.wait(900)
    await t.incoming('wei', { id: 'delay', voice: { length: 12 }, original: '跟你确认一下，因为海关延误，发货日期改到了十四号。', text: 'Confirming the shipment date moved to the 14th due to customs delay', language: 'Mandarin' }, { keep: 'unavailable' })
    t.step(3, 'This one failed. With money on the table you want to know. Press and hold the voice note and choose Try translating again.', { point: bubble('delay') })
    await t.until('retry'); await t.translate('delay'); await t.wait(900)
    await t.finish(4, 'The shipment moved to the 14th, and you found out in time. Failed translations are never silent, and trying again is one press.', [
      [/14|date|ship|late|delay/i, 'wei', { original: '抱歉耽误了，我每天都会更新进度。', text: 'Sorry for the delay, I’ll update you every day.', language: 'Mandarin' }]
    ], [['wei', { original: '合作愉快！', text: 'A pleasure doing business!', language: 'Mandarin' }], ['wei', { original: '没问题。', text: 'No problem.', language: 'Mandarin' }]])
  }
}

/* ------------------------------------------------------------------ 8 */
const fans: Record<string, Person> = {
  renato: { name: 'renato.10', role: 'CR7 Till I Die', source: faces.renato }, elise: { name: '~ Élise.99', role: 'Les Bleus Loyalist', source: faces.elise }, marcus: { name: 'Marcus', role: 'The Numbers Guy', source: faces.marcus }, sofia: { name: 'Sofia', role: 'Full-Time Realist', source: faces.sofia },
  aylin: { name: 'aylin.tactics', role: 'Tactics Guru', source: faces.aylin }, kwame: { name: '~ kwame_gh', role: 'After Game Experts', source: faces.kwame }, dhrul: { name: 'Dhrul Khan', source: faces.dhrul }, watari: { name: 'Mr. Watari Matsumoto', source: faces.watari }, priya: { name: 'Priya', source: faces.priya }, me
}
const varRoom: Scenario = {
  id: 'fans', name: 'Official VAR Room 🍻⚽🔥', subtitle: 'renato.10, Élise.99, Marcus, Sofia, aylin.tactics, +230', source: faces.varRoom, title: 'Two hundred messages, six languages',
  promise: 'You went to sleep during the match. Now the whole world is arguing and you want to join in.',
  you: 'You read English', minutes: 2, languages: 'Portuguese, French, Turkish, Japanese', time: '13:16', actions: groupCall,
  steps: ['Catch up in one press', 'Take a side', 'Say it out loud', 'React like a fan'],
  people: fans,
  start: {
    babel: 'on', from: 'top',
    messages: [{ id: 'date', date: 'Today' }, { id: 'summary' },
      { id: 'hurt', from: 'renato', original: 'Foi doloroso de ver, não importa se és fã dele ou não.', text: 'That hurt to watch, doesn’t matter if you’re a fan of his or not', language: 'Portuguese', time: '12:41', reaction: '😭💔', reactions: 41 },
      { id: 'chest', from: 'elise', original: 'Honnêtement, même en tant que fan de l’Espagne, le voir pleurer m’a touché en plein cœur.', text: 'Honestly, even as a Spain fan, seeing him cry got me right in the chest', language: 'French', time: '12:44' },
      { id: 'one', from: 'aylin', original: 'Bunun karşılaştırmayı tek taraflı yaptığına katılmıyorum — Ronaldo’nun 41 yaşında altı farklı Dünya Kupası’nda gol atan ilk adam olması gerçekten fiziksel olarak neredeyse imkansız.', text: 'I disagree that this makes the comparison one-sided though — Ronaldo becoming the first man ever to score at six different World Cups, at 41, is genuinely close to physically impossible.', language: 'Turkish', time: '12:58' },
      { id: 'meme', from: 'watari', original: 'これがそのミームの一番の部分です 👀 😂', text: 'This is the best part about the meme 👀 😂', language: 'Japanese', time: '13:04', reaction: '😂', reactions: 18 }]
  },
  row: { name: 'World Cup 2026', source: faces.worldCup, group: 'Official VAR Room 🍻⚽🔥', preview: 'OK!!!!!!! I need the VAR’s take RIGHT NOW', previewIcon: 'image-filled', time: '13:15', unread: 1200, mentioned: true },
  story: async t => {
    const summary = (state: 'closed' | 'loading' | 'open'): Partial<ChatMessage> => ({ node: <Summary unread={232} state={state} onOpen={() => t.act({ type: 'summary' })} onClose={() => { t.change('summary', summary('closed')); t.act({ type: 'summary-close' }) }} note="This summary may be incomplete there’s a high number of unread messages." points={['Group is debating whether the penalty save was legal (mixed opinions, still unresolved)', 'A poll was created: 67 votes for Messi, 32 for Ronaldo', 'Renato sent a voice note that got emotional about Ronaldo’s final World Cup', 'Everyone seems to be disagreeing on who’s the best between Messi and Ronaldo', 'Final watch party planned for Sunday, 3pm']} /> })
    t.change('summary', summary('closed'))
    t.step(0, '232 messages while you slept, in six languages. Do not scroll. Press Summarize at the top.', { point: `${bubble('summary')} [role=button]` })
    await t.until('summary')
    t.set({ coach: { ...t.state.coach, point: undefined } }); t.change('summary', summary('loading')); await t.wait(1900); t.change('summary', summary('open')); await t.wait(1600)
    t.step(1, 'Five lines, in English, visible only to you. And it admits it may have missed something. Now scroll down and vote.')
    await t.incoming('sofia', { id: 'poll', poll: { question: 'Who’s the greater World Cup player, all-time?', options: [{ id: 'a', label: 'Ronaldo — the longevity and six tournaments scored in', votes: 32 }, { id: 'b', label: 'Messi — the trophy and the records', votes: 67 }, { id: 'c', label: 'Neither, they’re different sports basically at this point', votes: 24 }, { id: 'd', label: 'Ask me again after the final 😩', votes: 44 }] } }, { typing: 700 })
    t.set({ coach: { ...t.state.coach, point: '[role=radio]' } })
    await t.until('vote'); await t.wait(500)
    await t.incoming('renato', { id: 'real', voice: { length: 36 }, original: 'Só quero dizer uma coisa a sério por um segundo. Cresci a ver este homem. Podem gostar dele ou não, mas respeito, de qualquer maneira.', text: 'I just want to say something real for a second. I grew up watching this man. Like him or not, respect either way.', language: 'Portuguese' })
    t.step(2, 'Renato got emotional, in Portuguese. Tell the room what you think. They will each read it in their own language.', { say: 'Respect either way. But one more tournament and I might need a referee for this chat', point: field })
    const said = await t.until('send', 'voice')
    await t.answer(said.text ?? '', [
      [/messi/i, 'renato', { id: 'back', original: 'Lá vem ele 😂 Seis Copas, irmão. SEIS.', text: 'Here he goes 😂 Six World Cups, brother. SIX.', language: 'Portuguese' }],
      [/ronaldo|cr7/i, 'elise', { id: 'back', original: 'Et le trophée, il est où ? 👀', text: 'And the trophy, where is it? 👀', language: 'French' }]
    ], ['kwame', { id: 'back', text: 'As the certified neutral in this chat, I brought popcorn 🍿' }])
    t.step(3, 'You are in. Press and hold a message and give it the face it deserves. The plus has more.', { point: bubble('back') })
    await t.until('react'); await t.wait(500)
    await t.finish(4, 'Six languages, one argument. Nobody chose English for the others, and nobody was left out.', [
      [/messi/i, 'aylin', { original: 'İstatistikler başka şey söylüyor', text: 'The statistics say something else', language: 'Turkish' }], [/ronaldo|cr7/i, 'renato', { original: 'Finalmente alguém com juízo', text: 'Finally someone with sense', language: 'Portuguese' }]
    ], [['priya', { original: 'फ़ाइनल के बाद बात करते हैं 😂', text: 'Let’s talk after the final 😂', language: 'Hindi' }], ['marcus', { text: 'I made a spreadsheet. You are all wrong.' }], ['watari', { original: '日曜日が楽しみですね', text: 'I’m looking forward to Sunday', language: 'Japanese' }]])
  }
}

export const scenarios: Scenario[] = [discovery, classroom, couple, team, family, field4, business, varRoom]
