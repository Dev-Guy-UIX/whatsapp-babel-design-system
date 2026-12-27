/* Phones read these pictures with require. The browser needs their addresses instead. */
const at = name => ({ uri: `/native/people/${name}.png`, width: 160, height: 160 })
module.exports = { people: { ulrich: at('ulrich'), fofYaounde: at('fof-yaounde'), worldCup: at('world-cup'), marcos: at('marcos'), lacolloc: at('lacolloc'), nzuzi: at('nzuzi'), mboa: at('mboa'), ixdf: at('ixdf'), yCombinator: at('y-combinator') } }
