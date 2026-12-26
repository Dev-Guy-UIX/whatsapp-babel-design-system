/* Moves an SVG path by (dx, dy) and rounds it. Only absolute commands move: relative ones already follow. */
const LENGTH = { m: 2, l: 2, h: 1, v: 1, c: 6, s: 4, q: 4, t: 2, a: 7, z: 0 }

export function movePath(d, dx, dy, digits = 3) {
  const round = n => String(+n.toFixed(digits))
  let out = ''
  for (const [, command, body] of d.matchAll(/([a-zA-Z])([^a-zA-Z]*(?:e-?\d+[^a-zA-Z]*)*)/g)) {
    const kind = command.toLowerCase(), size = LENGTH[kind]
    if (size === undefined) throw Error(`Unknown path command ${command}`)
    const numbers = (body.match(/-?(?:\d+\.\d*|\.\d+|\d+)(?:e-?\d+)?/g) || []).map(Number)
    if (size ? !numbers.length || numbers.length % size : numbers.length) throw Error(`Bad ${command} in path: ${body}`)
    const moved = numbers.map((n, i) => {
      if (command === kind) return n
      const at = i % size
      if (kind === 'h') return n + dx
      if (kind === 'v') return n + dy
      if (kind === 'a') return at === 5 ? n + dx : at === 6 ? n + dy : n
      return n + (at % 2 ? dy : dx)
    })
    out += command + moved.map(round).join(' ')
  }
  return out
}
