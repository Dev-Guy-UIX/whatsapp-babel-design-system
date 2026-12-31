type Kind = 'tag' | 'prop' | 'string' | 'value' | 'word' | 'call' | 'comment' | undefined
const words = /^(?:import|from|export|default|const|let|return|await|async|new|if|else|typeof|as)$/

/** Splits short JSX into colored parts. It knows whether it is inside a tag, inside braces or in plain text, so a message is never colored like code. */
function split(code: string) {
  const parts: [string, Kind][] = [], inside: ('js' | 'tag' | 'text')[] = ['js']
  let at = 0
  const take = (pattern: RegExp) => { pattern.lastIndex = at; return pattern.exec(code)?.[0] }
  const add = (text: string, kind?: Kind) => { parts.push([text, kind]); at += text.length }
  while (at < code.length) {
    const mode = inside.at(-1)!
    let found: string | undefined
    if (mode !== 'tag' && (found = take(/<\/?(?=[A-Za-z])/y))) {
      const closes = found === '</'
      add(found); add(take(/[\w.]+/y)!, 'tag')
      if (closes) { add(take(/\s*>/y) ?? ''); if (mode === 'text') inside.pop() } else inside.push('tag')
    }
    else if (mode === 'text') { if ((found = take(/[^<{]+/y))) add(found); else { add(code[at]); inside.push('js') } }
    else if (mode === 'tag' && (found = take(/\/>/y))) { add(found); inside.pop() }
    else if (mode === 'tag' && code[at] === '>') { add('>'); inside[inside.length - 1] = 'text' }
    else if ((found = take(/\/\/.*|\/\*[^]*?\*\//y))) add(found, 'comment')
    else if ((found = take(/"[^"]*"|'[^'\n]*'|`[^`]*`/y))) add(found, 'string')
    else if (code[at] === '{') { add('{'); inside.push('js') }
    else if (code[at] === '}') { add('}'); if (inside.length > 1) inside.pop() }
    else if ((found = take(/[A-Za-z_$][\w$]*/y))) {
      const next = code.slice(at + found.length)
      add(found, mode === 'tag' ? 'prop' : words.test(found) ? 'word' : /^(?:true|false|null|undefined)$/.test(found) ? 'value' : /^\(/.test(next) ? 'call' : undefined)
    }
    else if ((found = take(/\d+(?:\.\d+)?/y))) add(found, 'value')
    else if ((found = take(/=>|[=!<>]=+|&&|\|\||\?\?|\.\.\.|[=?:+*!-]/y))) add(found, 'word')
    else add(code[at])
  }
  return parts
}

/** Colors for code that changes while you play, in the same colors as the longer files, which are colored when the site is built. */
export const paint = (code: string) => split(code).map(([text, kind], i) => kind ? <span key={i} className={'c-' + kind}>{text}</span> : text)
