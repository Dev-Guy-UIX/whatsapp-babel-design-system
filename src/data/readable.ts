/** What people have to read, and what it sits on. The color page shows this list and scripts/check.mjs enforces it. */
export type Pair = [label: string, ink: string, surface: string]
const me = 'surface.primaryMessageBubbleMeBg', friend = 'surface.messageBubbleFriendBg', myQuote = 'surface.primaryMessageBubbleMeReplyBg', friendQuote = 'surface.messageBubbleFriendReplyBg', page = 'surface.outsideBg'

/** Small text: at least 4.5. */
export const readable: Pair[] = [
  ['Message in my bubble', 'text.defaultMainText', me],
  ['Message in a friend’s bubble', 'text.defaultMainText', friend],
  ['Time in my bubble', 'text.defaultOtherMainSecondary', me],
  ['Time in a friend’s bubble', 'text.defaultOtherMainSecondary', friend],
  ['Name in a quote, my bubble', 'text.secondaryReplyFriend', myQuote],
  ['“You” in a quote, my bubble', 'text.secondaryReplyFriendToMe', myQuote],
  ['Text in a quote, my bubble', 'text.defaultOtherMainSecondary', myQuote],
  ['Name in a quote, friend’s bubble', 'text.secondaryReplyFriend', friendQuote],
  ['“You” in a quote, friend’s bubble', 'text.secondaryReplyFriendToMe', friendQuote],
  ['Text in a quote, friend’s bubble', 'text.defaultOtherMainSecondary', friendQuote],
  ['“From Portuguese” badge', 'text.primaryDefault', friend],
  ['Name in a group', 'icon.secondaryLoadingMessage', friend],
  ['Last message in the chat list', 'text.defaultOtherMainSecondary', page],
  ['Date of a call', 'text.defaultSecondary', page],
  ['Missed call', 'text.errorDefault', page],
  ['Link in a card', 'text.secondaryBlue', page],
  ['Count on a badge', 'text.onColorDisplay', 'surface.primaryTextBg'],
  ['Main button in a card', 'text.primaryOnColor', 'surface.primaryTextBg'],
  ['Encryption notice', 'text.primaryOnColorNotification2', 'surface.primaryDefaultBgSecondary'],
  ['Secure service notice', 'text.primaryOnColorNotification', 'surface.primaryDefaultBg'],
  ['Speed of a voice message', 'text.defaultNeutralTextWhite', 'surface.voiceSpeed'],
  ['Hint in the message field', 'text.defaultMain', 'surface.inputInside']
]

/** Icons and controls: at least 3. */
export const visible: Pair[] = [
  ['Icon on the send button', 'icon.onColorDisplay', 'surface.primaryDefault'],
  ['Blue read ticks', 'icon.primaryBlueSecondary', me],
  ['Translate icon in a bubble', 'icon.defaultOtherMainSecondary', friend],
  ['More reactions', 'icon.defaultMoreReaction', 'surface.moreReaction'],
  ['Icons in the message field', 'icon.defaultSecondary', 'surface.inputInside']
]
