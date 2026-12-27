import { useContext, useEffect, useRef, useState } from 'react'
import { Animated, Pressable, View, type ImageSourcePropType } from 'react-native'
import Svg, { Path } from 'react-native-svg'
import { Avatar } from './Avatar'
import { useFrom } from './Bubble'
import { Icon } from './Icon'
import { BabelWords, LanguageBadge } from './LanguageBadge'
import { MessageStatus, type Status } from './MessageStatus'
import { duration, easing, useNativeDriver, useReducedMotion } from './motion'
import { Skeleton, Spinner } from './Skeleton'
import { SoundWave } from './SoundWave'
import { Text } from './Text'
import { useTheme } from './theme'
import { radius, space } from './tokens'

export type VoiceMessageProps = {
  name: string
  source?: ImageSourcePropType
  /** In seconds. */
  length: number
  time: string
  status?: Status
  /** Someone has listened to it: the microphone and the marker turn blue. */
  heard?: boolean
  /** none: Babel is off. */
  state?: 'none' | 'loading' | 'ready' | 'failed'
  language?: string
  transcript?: string
  translation?: string
  /** Opened from outside, such as from the menu of a long press. */
  showOriginal?: boolean
  onPlay?: () => void
  lowConfidence?: boolean
  /** What to check when Babel is unsure, such as Hard to hear. */
  reason?: string
  onRetry?: () => void
}

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`
const speeds = [1, 1.5, 2]

/** The recording stays the real voice. The translation comes first, and what was heard is one tap away. */
export function VoiceMessage({ name, source, length, time, status, heard: startHeard = false, state = 'ready', language = 'French', transcript = '', translation = '', showOriginal = false, onPlay, lowConfidence, reason, onRetry }: VoiceMessageProps) {
  const theme = useTheme()
  const words = useContext(BabelWords)
  const me = useFrom() === 'me'
  const reduced = useReducedMotion()
  const [playing, setPlaying] = useState(false)
  const [played, setPlayed] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [at, setAt] = useState(0)
  const [showingOriginal, setShowingOriginal] = useState(showOriginal)
  useEffect(() => { setShowingOriginal(showOriginal) }, [showOriginal])
  const [useful, setUseful] = useState<boolean>()
  const fade = useRef(new Animated.Value(1)).current
  const heard = startHeard || played

  /* Stands in for your audio player: replace it with the position your player reports. */
  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => setAt(value => Math.min(length, value + 0.1 * speed)), 100)
    return () => clearInterval(timer)
  }, [playing, length, speed])
  useEffect(() => { if (playing && at >= length) { setPlaying(false); setAt(0) } }, [at, length, playing])

  const swap = () => {
    setShowingOriginal(value => !value)
    if (reduced) return
    fade.setValue(0)
    Animated.timing(fade, { toValue: 1, duration: duration.slow, easing: easing.out, useNativeDriver }).start()
  }
  const quiet = theme.text.defaultOtherMainSecondary, ink = theme.icon.defaultOtherMainSecondary
  /* The face gives its place to the speed while the message plays. */
  const face = (
    <View style={{ width: 45, height: 45, alignItems: 'center' }}>
      {playing
        ? (
          <Pressable role="button" aria-label={`Speed ${speed}. Change it`} onPress={() => setSpeed(speeds[(speeds.indexOf(speed) + 1) % speeds.length])} hitSlop={10} style={{ width: 43, height: 26, marginTop: 5.5, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderRadius: radius[800], backgroundColor: theme.surface.voiceSpeed }}>
            <Text variant="textXsSemiBold" color={theme.text.defaultNeutralTextWhite}>{String(speed).replace('.', ',')}</Text>
            <Icon name="cross-outline" size={8} color={theme.text.defaultNeutralTextWhite} />
          </Pressable>
        )
        : (
          <>
            <Avatar name={name} source={source} size={45} />
            <View style={{ position: 'absolute', left: me ? 33 : -9, top: 22.5 }}><Microphone color={heard ? theme.icon.primaryBlueSecondary : me ? ink : theme.icon.defaultSecondary} edge={me ? theme.border.onColorMessageBubbleMeBg : theme.border.onColorMessageBubbleFriendBg} /></View>
          </>
        )}
    </View>
  )
  return (
    <View style={{ width: 257, maxWidth: '100%' }}>
      <View style={{ flexDirection: me ? 'row-reverse' : 'row', justifyContent: 'flex-end', gap: space[300], paddingTop: space[200], paddingLeft: space[200], paddingRight: space[250] }}>
        <View style={{ width: 182, flexShrink: 1, gap: 8.5, paddingTop: 5.5 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: space[300] }}>
            <Pressable role="button" aria-label={playing ? 'Pause' : 'Play'} onPress={() => { setPlaying(value => !value); setPlayed(true); if (!playing) onPlay?.() }} hitSlop={12}>
              {playing
                ? (
                  <View style={{ width: 24, height: 24, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 3.5 }}>
                    {[0, 1].map(bar => <View key={bar} style={{ width: 5.5, height: 15, borderRadius: 1, backgroundColor: theme.icon.defaultMain }} />)}
                  </View>
                )
                : <Svg width={24} height={24} viewBox="0 0 24 24"><Path d="M5.5 4.2C5.5 3.42 6.34 2.94 7.01 3.33L20.5 11.13C21.17 11.52 21.17 12.48 20.5 12.87L7.01 20.67C6.34 21.06 5.5 20.58 5.5 19.8Z" fill={ink} /></Svg>}
            </Pressable>
            <SoundWave progress={at / length} heard={heard} />
          </View>
          <Text variant="paragraph2Xs" color={quiet} style={{ paddingLeft: 36 }}>{clock(at || length)}</Text>
        </View>
        {face}
      </View>
      <View style={{ minHeight: 16, flexDirection: 'row', alignItems: 'center', gap: space[100], marginTop: state === 'none' && me ? -space[150] : space[100], paddingHorizontal: space[200] }}>
        {state === 'loading' && <Spinner color={ink} />}
        {state === 'failed' && <Icon name="exclamation-mark-circle-outline" size={16} color={ink} label="No transcript" />}
        <View style={{ flex: 1, flexDirection: 'row' }}>
          {state === 'loading' && <Text variant="paragraph2Xs" color={quiet}>{words.transcribing}</Text>}
          {(state === 'ready' || (state === 'none' && !me)) && <Text variant="paragraph2Xs" color={theme.text.primaryDefault}>{words.transcription}</Text>}
        </View>
        {state !== 'none' && <LanguageBadge language={language} loading={state === 'loading'} showingOriginal={state === 'ready' && showingOriginal} lowConfidence={lowConfidence || state === 'failed'} reason={state === 'failed' ? 'Translation unavailable' : reason} onPress={state === 'ready' && transcript ? swap : state === 'failed' ? onRetry : undefined} />}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: space[50] }}>
          <Text variant="paragraph2Xs" color={quiet}>{time}</Text>
          {status && <MessageStatus status={status} />}
        </View>
      </View>
      {state === 'loading' && <View style={{ paddingHorizontal: space[250], paddingBottom: space[100] }}><Skeleton lines={3} last="64%" from={me ? 'me' : 'friend'} width={229} /></View>}
      {state === 'ready' && (
        <View style={{ gap: space[100], paddingTop: space[100], paddingHorizontal: space[250] }}>
          <Animated.View style={{ opacity: fade }}><Text color={quiet}>"{showingOriginal || !translation ? transcript : translation}"</Text></Animated.View>
          {useful === undefined
            ? <Text variant="paragraph2Xs" color={quiet}>
                {words.useful[0]}<Text variant="paragraph2Xs" role="button" color={theme.text.primaryDefault} onPress={() => setUseful(true)}>{words.useful[1]}</Text>{words.useful[2]}<Text variant="paragraph2Xs" role="button" color={theme.text.primaryDefault} onPress={() => setUseful(false)}>{words.useful[3]}</Text>?
              </Text>
            : <Text variant="paragraph2Xs" color={quiet}>{words.thanks}</Text>}
        </View>
      )}
    </View>
  )
}

/** Icon/mic/fill in Figma, with its 1.5 outline in the color of the bubble. */
function Microphone({ color, edge }: { color: string; edge: string }) {
  const body = 'M12 3A3 3 0 0 1 15 6V12A3 3 0 0 1 9 12V6A3 3 0 0 1 12 3Z', stand = 'M7 11.5V12A5 5 0 0 0 17 12V11.5M12 17V20.5'
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path d={stand} stroke={edge} strokeWidth={4.4} strokeLinecap="round" />
      <Path d={body} fill={edge} stroke={edge} strokeWidth={3} />
      <Path d={stand} stroke={color} strokeWidth={1.4} strokeLinecap="round" />
      <Path d={body} fill={color} />
    </Svg>
  )
}
