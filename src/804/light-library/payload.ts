import type { LightEffectPayload } from './types'

const MATRIX_FRAME_LENGTH = 230
const AXIAL_FRAME_LENGTH = 89
const HEX_COLOR_PATTERN = /^[0-9A-F]{6}$/

type PayloadRecord = Record<string, unknown>
type FrameFieldName = 'frames' | 'frames_axial'

const isIntegerInRange = (value: unknown, min: number, max: number): value is number =>
  typeof value === 'number' && Number.isInteger(value) && value >= min && value <= max

const normalizeColor = (
  value: unknown,
  fieldName: FrameFieldName,
  frameIndex: number,
  colorIndex: number,
): string => {
  const location = `${fieldName} 第 ${frameIndex + 1} 帧第 ${colorIndex + 1} 个颜色`

  if (typeof value !== 'string') {
    throw new Error(`${location}必须是字符串`)
  }

  const normalized = value.replace(/^#/, '').toUpperCase()

  if (!HEX_COLOR_PATTERN.test(normalized)) {
    throw new Error(`${location}必须是 6 位十六进制 RGB`)
  }

  return normalized
}

const normalizeFrames = (
  value: unknown,
  fieldName: FrameFieldName,
  frameLength: number,
  emptyMessage: string,
  lengthMessage: string,
): string[][] => {
  if (!Array.isArray(value) || value.length === 0) {
    throw new Error(emptyMessage)
  }

  return value.map((frame, frameIndex) => {
    if (!Array.isArray(frame) || frame.length !== frameLength) {
      throw new Error(lengthMessage)
    }

    return frame.map((color, colorIndex) => normalizeColor(color, fieldName, frameIndex, colorIndex))
  })
}

const normalizeDescription = (value: unknown): string | undefined => {
  if (value === undefined) {
    return undefined
  }

  if (typeof value !== 'string') {
    throw new Error('description 必须是非空字符串')
  }

  const normalized = value.trim()

  if (normalized.length === 0) {
    throw new Error('description 必须是非空字符串')
  }

  return normalized
}

const normalizePayloadRecord = (payload: PayloadRecord): LightEffectPayload => {
  if (!isIntegerInRange(payload.speed, 1, 255)) {
    throw new Error('speed 必须是 1-255 的整数')
  }

  const brightness = payload.brightness === undefined ? 255 : payload.brightness

  if (!isIntegerInRange(brightness, 0, 255)) {
    throw new Error('brightness 必须是 0-255 的整数')
  }

  const frames = normalizeFrames(
    payload.frames,
    'frames',
    MATRIX_FRAME_LENGTH,
    'frames 必须是非空数组',
    '矩阵灯每帧必须包含 230 个颜色',
  )

  const framesAxialSource = payload.frames_axial ?? payload.framesAxial
  const framesAxial = normalizeFrames(
    framesAxialSource,
    'frames_axial',
    AXIAL_FRAME_LENGTH,
    'frames_axial 必须是非空数组',
    '轴灯每帧必须包含 89 个颜色',
  )

  const description = normalizeDescription(payload.description)
  const normalizedPayload: LightEffectPayload = {
    speed: payload.speed,
    brightness,
    frames,
    frames_axial: framesAxial,
  }

  if (description !== undefined) {
    normalizedPayload.description = description
  }

  return normalizedPayload
}

export const parseLightEffectPayload = (payloadText: string): LightEffectPayload => {
  let parsed: unknown

  try {
    parsed = JSON.parse(payloadText)
  } catch {
    throw new Error('灯效 JSON 格式错误')
  }

  if (typeof parsed !== 'object' || parsed === null) {
    throw new Error('灯效 JSON 格式错误')
  }

  return normalizePayloadRecord(parsed as PayloadRecord)
}

export const stringifyLightEffectPayload = (payload: LightEffectPayload): string => {
  return JSON.stringify(normalizePayloadRecord(payload as PayloadRecord))
}
