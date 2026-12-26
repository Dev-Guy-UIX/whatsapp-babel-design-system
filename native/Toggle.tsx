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
      style={{ width: 38, height: 22, padding: 1, justifyContent: 'center', borderRadius: radius.round, borderWidth: borderWidth[100], borderColor: line, backgroundColor: value ? theme.surface.primaryDefault : 'transparent', opacity: disabled ? 0.45 : 1 }}
    >
      <Animated.View style={{ width: 18, height: 18, borderRadius: 9, alignItems: 'center', justifyContent: 'center', backgroundColor: value ? theme.icon.onColorDisplay : line, transform: [{ translateX: slide.interpolate({ inputRange: [0, 1], outputRange: [0, 16] }) }] }}>
        <Icon name={value ? 'check-outline' : 'minus-outline'} size={13} color={value ? theme.surface.primaryDefault : theme.surface.outsideBg} />
      </Animated.View>
    </Pressable>
  )
}
