import type { LightEffectPayload } from './types'

type PendingLightLibraryEditorApply = {
  initialFrame: number
  payload: LightEffectPayload
  shouldAutoPlay: boolean
}

let pendingLightLibraryEditorApply: PendingLightLibraryEditorApply | null = null

const normalizeColor = (value: string | undefined) =>
  (value ?? '000000').replace(/^#/, '').toUpperCase()

const cloneFrames = (frames: string[][]) =>
  frames.map((frame) => frame.map((color) => normalizeColor(color)))

const clonePayload = (payload: LightEffectPayload): LightEffectPayload => ({
  speed: payload.speed,
  brightness: payload.brightness,
  description: payload.description,
  frames: cloneFrames(payload.frames),
  frames_axial: cloneFrames(payload.frames_axial),
})

const hasVisibleColor = (frame: string[] | undefined) =>
  Array.isArray(frame) && frame.some((color) => normalizeColor(color) !== '000000')

const resolveInitialFrame = (payload: LightEffectPayload) => {
  const totalFrames = Math.max(payload.frames.length, payload.frames_axial.length, 1)

  for (let frameIndex = 0; frameIndex < totalFrames; frameIndex += 1) {
    const matrixFrame = payload.frames[frameIndex] ?? payload.frames[0]
    const axialFrame = payload.frames_axial[frameIndex] ?? payload.frames_axial[0]

    if (hasVisibleColor(matrixFrame) || hasVisibleColor(axialFrame)) {
      return frameIndex + 1
    }
  }

  return 1
}

export const queueLightLibraryEditorApply = (payload: LightEffectPayload) => {
  const normalizedPayload = clonePayload(payload)
  const totalFrames = Math.max(
    normalizedPayload.frames.length,
    normalizedPayload.frames_axial.length,
    1
  )
  pendingLightLibraryEditorApply = {
    payload: normalizedPayload,
    initialFrame: resolveInitialFrame(normalizedPayload),
    shouldAutoPlay: totalFrames > 1,
  }
}

export const consumePendingLightLibraryEditorApply = () => {
  const pending = pendingLightLibraryEditorApply
  pendingLightLibraryEditorApply = null
  return pending
}
