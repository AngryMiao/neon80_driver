import React, { useEffect, useMemo, useRef, useState } from 'react'
import axialBg from '@/src/804/assets/axial_bg.png'
import { Square, SquareWrapper } from '@/src/804/components/widget/containers'
import type { LightEffectPayload } from '@/src/804/light-library/types'

const MATRIX_ROWS = 5
const MATRIX_COLS = 46
const MATRIX_FRAME_LENGTH = MATRIX_ROWS * MATRIX_COLS
const AXIAL_FRAME_LENGTH = 89
export const LIGHT_LIBRARY_PREVIEW_BASE_WIDTH = 1025
export const LIGHT_LIBRARY_PREVIEW_BASE_HEIGHT = 512
const MATRIX_TOP_OFFSET = 17
const MATRIX_RIGHT_OFFSET = 4
const MATRIX_PADDING = 8
const AXIAL_BG_SOURCE_WIDTH = 1555
const AXIAL_BG_SOURCE_HEIGHT = 777
const AXIAL_BOX_WIDTH = 38
const AXIAL_BOX_HEIGHT = 38
const AXIAL_DOT_SIZE = 11
const AXIAL_BOX_OFFSET_X = 24
const AXIAL_BOX_OFFSET_Y = 18
const AXIAL_DOT_OFFSET = (AXIAL_BOX_WIDTH - AXIAL_DOT_SIZE) / 2
const AXIAL_INDICES = Array.from({ length: AXIAL_FRAME_LENGTH }, (_, index) => index)
const MATRIX_CELL_WIDTH = 14
const MATRIX_CELL_HEIGHT = 12.5
const MATRIX_CELL_SPACING_X = 21
const MATRIX_CELL_SPACING_Y = 19.5
const MATRIX_START_X = 33
const MATRIX_START_Y = 28.5
const AXIAL_PREVIEW_CENTERS: ReadonlyArray<readonly [number, number]> = [
  [103, 262], [200, 262], [278, 262], [356, 262], [434, 262], [531, 262], [609, 262],
  [687, 262], [765, 262], [862, 262], [940, 262], [1018, 262], [1096, 262], [1193, 262],
  [1291, 262], [1369, 262], [1447, 262],
  [103, 361], [181, 361], [259, 361], [337, 361], [415, 361], [493, 361], [571, 361],
  [649, 361], [726, 361], [804, 361], [882, 361], [960, 361], [1038, 361], [1155, 361],
  [1291, 361], [1369, 361], [1447, 361],
  [122, 439], [219, 439], [297, 439], [375, 439], [453, 439], [531, 439], [609, 439],
  [687, 439], [765, 439], [843, 439], [921, 439], [999, 439], [1077, 439], [1174, 439],
  [1291, 439], [1369, 439], [1447, 439],
  [131, 517], [239, 517], [317, 517], [395, 517], [473, 517], [551, 517], [629, 517],
  [707, 517], [785, 517], [863, 517], [941, 517], [1019, 517], [1145, 517],
  [151, 595], [278, 595], [356, 595], [434, 595], [512, 595], [590, 595], [668, 595],
  [746, 595], [823, 595], [901, 595], [979, 595], [1125, 595], [1369, 595],
  [122, 673], [219, 673], [317, 673], [434, 673], [648, 673], [902, 673], [979, 673],
  [1076, 673], [1173, 673], [1291, 673], [1369, 673], [1447, 673],
]

const createFallbackFrame = (length: number) =>
  Array.from({ length }, () => '000000')

const getFrameAtIndex = (
  frames: string[][],
  frameIndex: number,
  expectedLength: number
) => {
  if (frames.length === 0) {
    return createFallbackFrame(expectedLength)
  }

  const safeFrame = frames[frameIndex % frames.length] ?? frames[0]
  if (!Array.isArray(safeFrame)) {
    return createFallbackFrame(expectedLength)
  }

  return Array.from({ length: expectedLength }, (_, index) => safeFrame[index] ?? '000000')
}

const formatColor = (value: string | undefined) => `#${(value ?? '000000').replace(/^#/, '')}`

let previewBackgroundImagePromise: Promise<HTMLImageElement> | null = null
let previewBackgroundImage: HTMLImageElement | null = null

const loadPreviewBackgroundImage = (source: string) => {
  if (typeof window === 'undefined') {
    return Promise.resolve<HTMLImageElement | null>(null)
  }

  if (previewBackgroundImage && previewBackgroundImage.src === source) {
    return Promise.resolve(previewBackgroundImage)
  }

  if (previewBackgroundImagePromise) {
    return previewBackgroundImagePromise
  }

  previewBackgroundImagePromise = new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image()
    image.onload = () => {
      previewBackgroundImage = image
      resolve(image)
    }
    image.onerror = () => {
      previewBackgroundImagePromise = null
      reject(new Error('failed to load preview background'))
    }
    image.src = source
  })

  return previewBackgroundImagePromise
}

const drawCompactPreview = ({
  canvas,
  width,
  height,
  backgroundImage,
  matrixFrame,
  axialFrame,
}: {
  canvas: HTMLCanvasElement
  width: number
  height: number
  backgroundImage: HTMLImageElement | null
  matrixFrame: string[]
  axialFrame: string[]
}) => {
  const context = canvas.getContext('2d')
  if (!context) {
    return
  }

  canvas.width = width
  canvas.height = height
  canvas.style.width = `${width}px`
  canvas.style.height = `${height}px`

  context.clearRect(0, 0, width, height)

  if (backgroundImage) {
    context.drawImage(backgroundImage, 0, 0, width, height)
  }

  const scaleX = width / LIGHT_LIBRARY_PREVIEW_BASE_WIDTH
  const scaleY = height / LIGHT_LIBRARY_PREVIEW_BASE_HEIGHT

  for (let rowIndex = 0; rowIndex < MATRIX_ROWS; rowIndex += 1) {
    for (let colIndex = 0; colIndex < MATRIX_COLS; colIndex += 1) {
      const frameIndex = rowIndex * MATRIX_COLS + colIndex
      context.fillStyle = formatColor(matrixFrame[frameIndex])
      context.fillRect(
        (MATRIX_START_X + colIndex * MATRIX_CELL_SPACING_X) * scaleX,
        (MATRIX_START_Y + rowIndex * MATRIX_CELL_SPACING_Y) * scaleY,
        MATRIX_CELL_WIDTH * scaleX,
        MATRIX_CELL_HEIGHT * scaleY,
      )
    }
  }

  AXIAL_INDICES.forEach((index) => {
    const [sourceCenterX, sourceCenterY] = AXIAL_PREVIEW_CENTERS[index] ?? AXIAL_PREVIEW_CENTERS[0]
    const centerX = (sourceCenterX * LIGHT_LIBRARY_PREVIEW_BASE_WIDTH / AXIAL_BG_SOURCE_WIDTH) * scaleX
    const centerY = (sourceCenterY * LIGHT_LIBRARY_PREVIEW_BASE_HEIGHT / AXIAL_BG_SOURCE_HEIGHT) * scaleY
    const radius = (AXIAL_DOT_SIZE / 2) * Math.min(scaleX, scaleY)
    const color = formatColor(axialFrame[index])

    context.beginPath()
    context.fillStyle = color
    context.shadowColor = color
    context.shadowBlur = 5
    context.arc(centerX, centerY, radius, 0, Math.PI * 2)
    context.fill()
  })

  context.shadowColor = 'transparent'
  context.shadowBlur = 0
}

type LightLibraryPreviewProps = {
  payload: LightEffectPayload
  compact?: boolean
  animate?: boolean
  scale?: number
}

const LightLibraryPreviewComponent = ({
  payload,
  compact = false,
  animate = true,
  scale,
}: LightLibraryPreviewProps) => {
  const totalFrames = Math.max(payload.frames.length, payload.frames_axial.length, 1)
  const [currentFrameIndex, setCurrentFrameIndex] = useState(0)
  const compactCanvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    setCurrentFrameIndex(0)
  }, [payload])

  useEffect(() => {
    if (!animate || totalFrames <= 1) {
      return
    }

    const interval = window.setInterval(() => {
      setCurrentFrameIndex((previous) => (previous + 1) % totalFrames)
    }, Math.max(payload.speed, 80))

    return () => window.clearInterval(interval)
  }, [animate, payload.speed, totalFrames])

  const matrixFrame = useMemo(
    () => getFrameAtIndex(payload.frames, currentFrameIndex, MATRIX_FRAME_LENGTH),
    [payload.frames, currentFrameIndex]
  )
  const axialFrame = useMemo(
    () => getFrameAtIndex(payload.frames_axial, currentFrameIndex, AXIAL_FRAME_LENGTH),
    [payload.frames_axial, currentFrameIndex]
  )

  const previewScale = scale ?? (compact ? 0.116 : 0.48)
  const axialBgUrl = typeof axialBg === 'string' ? axialBg : axialBg.src
  const axialScaleX = LIGHT_LIBRARY_PREVIEW_BASE_WIDTH / AXIAL_BG_SOURCE_WIDTH
  const axialScaleY = LIGHT_LIBRARY_PREVIEW_BASE_HEIGHT / AXIAL_BG_SOURCE_HEIGHT
  const containerRadius = compact ? '0px' : '18px'
  const compactWidth = Math.max(1, Math.round(LIGHT_LIBRARY_PREVIEW_BASE_WIDTH * previewScale))
  const compactHeight = Math.max(1, Math.round(LIGHT_LIBRARY_PREVIEW_BASE_HEIGHT * previewScale))

  useEffect(() => {
    if (!compact) {
      return
    }

    const canvas = compactCanvasRef.current
    if (!canvas) {
      return
    }

    let cancelled = false

    const render = async () => {
      let backgroundImage: HTMLImageElement | null = null

      try {
        backgroundImage = await loadPreviewBackgroundImage(axialBgUrl)
      } catch {
        backgroundImage = null
      }

      if (cancelled) {
        return
      }

      drawCompactPreview({
        canvas,
        width: compactWidth,
        height: compactHeight,
        backgroundImage,
        matrixFrame,
        axialFrame,
      })
    }

    void render()

    return () => {
      cancelled = true
    }
  }, [axialBgUrl, axialFrame, compact, compactHeight, compactWidth, matrixFrame])

  if (compact) {
    return (
      <canvas
        ref={compactCanvasRef}
        style={{
          width: `${compactWidth}px`,
          height: `${compactHeight}px`,
          display: 'block',
          overflow: 'hidden',
          borderRadius: containerRadius,
          background: '#09060f',
        }}
      />
    )
  }

  return (
    <div
      style={{
        width: `${LIGHT_LIBRARY_PREVIEW_BASE_WIDTH * previewScale}px`,
        height: `${LIGHT_LIBRARY_PREVIEW_BASE_HEIGHT * previewScale}px`,
        overflow: 'hidden',
        borderRadius: containerRadius,
      }}
    >
      <div
        style={{
          width: `${LIGHT_LIBRARY_PREVIEW_BASE_WIDTH}px`,
          height: `${LIGHT_LIBRARY_PREVIEW_BASE_HEIGHT}px`,
          transform: `scale(${previewScale})`,
          transformOrigin: 'top left',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          backgroundImage: `url(${axialBgUrl})`,
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          position: 'relative',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            display: 'inline-block',
            padding: `${MATRIX_PADDING}px`,
            marginTop: `${MATRIX_TOP_OFFSET}px`,
            marginRight: `${MATRIX_RIGHT_OFFSET}px`,
          }}
        >
          {Array.from({ length: MATRIX_ROWS }, (_, rowIndex) => (
            <div key={rowIndex} style={{ display: 'flex' }}>
              {Array.from({ length: MATRIX_COLS }, (_, colIndex) => {
                const frameIndex = rowIndex * MATRIX_COLS + colIndex
                return (
                  <SquareWrapper key={`${rowIndex}-${colIndex}`}>
                    <Square color={formatColor(matrixFrame[frameIndex])} />
                  </SquareWrapper>
                )
              })}
            </div>
          ))}
        </div>

        {AXIAL_INDICES.map((index) => {
          const color = formatColor(axialFrame[index])
          const [sourceCenterX, sourceCenterY] = AXIAL_PREVIEW_CENTERS[index] ?? AXIAL_PREVIEW_CENTERS[0]
          const centerX = sourceCenterX * axialScaleX
          const centerY = sourceCenterY * axialScaleY
          const left = centerX - AXIAL_BOX_OFFSET_X
          const top = centerY - AXIAL_BOX_OFFSET_Y

          return (
            <div
              key={index}
              style={{
                position: 'absolute',
                width: `${AXIAL_BOX_WIDTH}px`,
                height: `${AXIAL_BOX_HEIGHT}px`,
                left: `${left}px`,
                top: `${top}px`,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  width: `${AXIAL_DOT_SIZE}px`,
                  height: `${AXIAL_DOT_SIZE}px`,
                  left: `${AXIAL_DOT_OFFSET}px`,
                  top: `${AXIAL_DOT_OFFSET}px`,
                  borderRadius: compact ? '0px' : '999px',
                  backgroundColor: color,
                  boxShadow: `${color} 0 0 ${compact ? '6px' : '12px'} ${compact ? '3px' : '6px'}`,
                }}
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}

export const LightLibraryPreview = React.memo(LightLibraryPreviewComponent)
