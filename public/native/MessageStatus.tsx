import { Icon, type IconName } from './Icon'
import { useTheme } from './theme'

export type Status = 'sending' | 'sent' | 'delivered' | 'read'

const icons: Record<Status, [IconName, string]> = {
  sending: ['clock-square-outline', 'Sending'],
  sent: ['check-outline', 'Sent'],
  delivered: ['checks-outline', 'Delivered'],
  read: ['checks-outline', 'Read']
}

export function MessageStatus({ status, size = 16 }: { status: Status; size?: number }) {
  const theme = useTheme()
  const [name, label] = icons[status]
  return <Icon name={name} label={label} size={size} color={status === 'read' ? theme.icon.primaryBlueSecondary : theme.icon.defaultOtherMainSecondary} />
}
