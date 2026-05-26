import type { KeyboardAPI } from '../utils/keyboard-api'
import type { LightEffectPayload } from './types'

type KeyboardRgbWriter = Pick<KeyboardAPI, 'setRGB'>

type PushLightEffectOptions = {
  api: KeyboardRgbWriter
  payload: LightEffectPayload
  startChannel: number
  onProgress?: (progress: number) => void
  onChannelStart?: (stepIndex: number, channel: number) => void
}

const MATRIX_CHANNEL_OFFSET = 3
const STOP_RECURSION_CHANNEL = 7

const mapMatrixFrameToSideFrame = (frame: string[]) => {
  const numRows = 5
  const numCols = 46
  const originalImage: string[][] = []

  for (let row = 0; row < numRows; row += 1) {
    originalImage[row] = []
    for (let col = 0; col < numCols; col += 1) {
      originalImage[row].push(frame[row * numCols + col])
    }
  }

  const targetHeight = 4
  const targetWidth = 21
  const widthRatio = originalImage[0].length / targetWidth
  const heightRatio = originalImage.length / targetHeight
  const targetImage: string[] = []

  for (let y = 0; y < targetHeight; y += 1) {
    for (let x = 0; x < targetWidth; x += 1) {
      const originalX = Math.floor(x * widthRatio)
      const originalY = Math.floor(y * heightRatio)
      const pixel = originalImage[originalY][originalX]

      if (
        !(y === 0 && x > 4 && x < 16) &&
        !(y === 1 && (x === 6 || x === 7)) &&
        !(y === 3 && x === 6)
      ) {
        targetImage.push(pixel)
      }
    }
  }

  return targetImage
}

const getChannelFrames = (payload: LightEffectPayload, channel: number) => {
  if (channel > 6) {
    return payload.frames.map(mapMatrixFrameToSideFrame)
  }

  if (channel > 3) {
    return payload.frames
  }

  return payload.frames_axial
}

const getNextChannel = (channel: number) => channel + MATRIX_CHANNEL_OFFSET

const sendChannel = async (
  api: KeyboardRgbWriter,
  payload: LightEffectPayload,
  channel: number,
  onProgress?: (progress: number) => void,
) => {
  const frames = getChannelFrames(payload, channel)
  const totalPackets = frames.reduce((total, frame) => total + Math.ceil(frame.length / 8), 0)
  let sentPackets = 0

  for (let frameIndex = 0; frameIndex < frames.length; frameIndex += 1) {
    const frame = frames[frameIndex]
    const numPackets = Math.ceil(frame.length / 8)

    for (let packetIndex = 0; packetIndex < numPackets; packetIndex += 1) {
      const startIndex = packetIndex * 8
      const endIndex = Math.min((packetIndex + 1) * 8, frame.length)
      const packetData = frame.slice(startIndex, endIndex).join('')
      const isLastPacket = frameIndex === frames.length - 1 && packetIndex === numPackets - 1
      const packIndex = isLastPacket ? 255 : packetIndex

      await api.setRGB(
        channel,
        frameIndex,
        packIndex,
        payload.brightness,
        payload.speed,
        packetData,
      )
      sentPackets += 1
      onProgress?.(Math.floor((sentPackets / totalPackets) * 100))
    }
  }
}

export const pushLightEffectToDevice = async ({
  api,
  payload,
  startChannel,
  onProgress,
  onChannelStart,
}: PushLightEffectOptions) => {
  if (startChannel === 0) {
    return
  }

  let channel = startChannel
  let stepIndex = 0

  while (true) {
    onChannelStart?.(stepIndex, channel)
    await sendChannel(api, payload, channel, onProgress)

    if (channel >= STOP_RECURSION_CHANNEL) {
      break
    }

    channel = getNextChannel(channel)
    stepIndex += 1
  }
}
