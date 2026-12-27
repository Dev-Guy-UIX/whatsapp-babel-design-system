import { useEffect, useRef } from 'react'
import { Animated, Pressable } from 'react-native'
import { Icon } from './Icon'
import { duration, easing, useNativeDriver, useReducedMotion } from './motion'
import { useTheme } from './theme'
import { borderWidth, radius } from './tokens'

export type ToggleProps = {
  value: boolean
  onValueChange?: (value: boolean) => void
  /** What the switch turns on. Read by screen readers. */
  label: string
  disabled?: boolean
}

export function Toggle({ value, onValueChange, label, disabled }: ToggleProps) {
  const theme = useTheme()
  const reduced = useReducedMotion()
  const slide = useRef(new Animated.Value(value ? 1 : 0)).current
  useEffect(() => {
    Animated.timing(slide, { toValue: value ? 1 : 0, duration: reduced ? 0 : duration.base, easing: easing.out, useNativeDriver }).start()
  }, [value, reduced, slide])
  const line = value ? theme.surface.primaryDefault : theme.border.defaultToggle
  return (
    <Pressable
      role="switch"
      aria-checked={value}
      aria-label={label}
      disabled={disabled}
      onPress={() => onValueChange?.(!value)}
      hitSlop={13}
      style={{ width: 38, height: 22, padding: 0.5, justifyContent: 'center', borderRadius: radius.round, borderWidth: borderWidth[150], borderColor: line, backgroundColor: value ? theme.surface.primaryDefault : theme.surface.messageBubbleFriendReplyBg, opacity: disabled ? 0.45 : 1 }}
    >
      <Animated.View style={{ width: 18, height: 18, borderRadius: 9, alignItems: 'center', justifyContent: 'center', backgroundColor: value ? theme.icon.onColorDisplay : line, transform: [{ translateX: slide.interpolate({ inputRange: [0, 1], outputRange: [0, 16] }) }, { scale: slide.interpolate({ inputRange: [0, 1], outputRange: [14 / 18, 1] }) }] }}>
        <Icon name={value ? 'check-outline' : 'minus-outline'} size={value ? 16 : 18} color={value ? theme.surface.primaryDefault : theme.surface.messageBubbleFriendReplyBg} />
      </Animated.View>
    </Pressable>
  )
}
