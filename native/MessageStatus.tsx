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
