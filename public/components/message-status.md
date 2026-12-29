# MessageStatus

Sending, sent, delivered, read.

- Level: atoms
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4076-31021 ("Message Status", 3 variants)
- Source: https://babel.ulrich-uix.dev/native/MessageStatus.tsx
- Needs: Icon, theme

## Use it

Only on your own messages, after the time.

## Avoid

Do not recolor it. Blue means read, and people already know that.

## Example

```tsx
<MessageStatus status="read" />
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| status (required) | `Status` |  |  |
| size | `number` | `16` |  |
| color | `string` |  | On top of a picture, where the usual gray would be lost. Read stays blue. |

## Tokens

- `theme.icon.primaryBlueSecondary` is Mapped / Icon/Primary/Blue-Secondary in Figma
- `theme.icon.defaultOtherMainSecondary` is Mapped / Icon/Default/other-main-Secondary in Figma

## Source

```tsx
import { Icon, type IconName } from './Icon'
import { useTheme } from './theme'

export type Status = 'sending' | 'sent' | 'delivered' | 'read'

const icons: Record<Status, [IconName, string]> = {
  sending: ['clock-square-outline', 'Sending'],
  sent: ['check-outline', 'Sent'],
  delivered: ['checks-outline', 'Delivered'],
  read: ['checks-outline', 'Read']
}

export type MessageStatusProps = {
  status: Status
  size?: number
  /** On top of a picture, where the usual gray would be lost. Read stays blue. */
  color?: string
}

export function MessageStatus({ status, size = 16, color }: MessageStatusProps) {
  const theme = useTheme()
  const [name, label] = icons[status]
  return <Icon name={name} label={label} size={size} color={status === 'read' ? theme.icon.primaryBlueSecondary : color ?? theme.icon.defaultOtherMainSecondary} />
}
```
