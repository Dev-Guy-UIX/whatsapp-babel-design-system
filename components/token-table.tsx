export type UsedToken = { kind: 'color' | 'type' | 'shadow' | 'radius' | 'space'; code: string; figma: string; value: string | Record<string, string> | null }
const path = (t: UsedToken) => t.kind === 'color' ? `theme.${t.code}` : /^\d/.test(t.code) ? `${t.kind}[${t.code}]` : `${t.kind}.${t.code}`

export function TokenTable({ tokens }: { tokens: UsedToken[] }) {
  return (
    <div className="scroll" tabIndex={0} role="region" aria-label="Tokens"><table>
      <thead><tr><th scope="col">In code</th><th scope="col">In Figma</th></tr></thead>
      <tbody>{tokens.map(t => <tr key={t.kind + t.code}><th scope="row">{t.kind === 'color' && <i className="dot" style={{ background: `var(--${t.code.replace('.', '-')})` }} />}<code>{path(t)}</code></th><td>{t.figma}</td></tr>)}</tbody>
    </table></div>
  )
}
