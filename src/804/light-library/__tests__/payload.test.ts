import assert from 'node:assert/strict'
import test from 'node:test'

import {
  parseLightEffectPayload,
  stringifyLightEffectPayload,
} from '../payload'
import type { LightEffectPayload } from '../types'

const MATRIX_FRAME = Array.from({ length: 230 }, (_, index) =>
  index % 3 === 0 ? '#ff00aa' : index % 3 === 1 ? '00ff00' : '#123abc',
)

const AXIAL_FRAME = Array.from({ length: 89 }, (_, index) =>
  index % 2 === 0 ? '#abcdef' : '123456',
)

const createPayload = (): LightEffectPayload => ({
  speed: 12,
  brightness: 200,
  description: 'demo effect',
  frames: [MATRIX_FRAME],
  frames_axial: [AXIAL_FRAME],
})

test('parseLightEffectPayload 接受完整 804 payload text', () => {
  const payload = parseLightEffectPayload(
    JSON.stringify(createPayload()),
  )

  assert.equal(payload.speed, 12)
  assert.equal(payload.brightness, 200)
  assert.equal(payload.description, 'demo effect')
  assert.equal(payload.frames.length, 1)
  assert.equal(payload.frames[0].length, 230)
  assert.equal(payload.frames_axial.length, 1)
  assert.equal(payload.frames_axial[0].length, 89)
})

test('parseLightEffectPayload 规范化 lowercase 和带 # 的颜色值', () => {
  const payload = parseLightEffectPayload(
    JSON.stringify({
      speed: 1,
      brightness: 255,
      frames: [['#ff00aa', '00ff00', '#123abc', ...Array(227).fill('abcdef')]],
      framesAxial: [['#abcdef', '123456', ...Array(87).fill('#0f0f0f')]],
    }),
  )

  assert.equal(payload.frames[0][0], 'FF00AA')
  assert.equal(payload.frames[0][1], '00FF00')
  assert.equal(payload.frames[0][2], '123ABC')
  assert.equal(payload.frames_axial[0][0], 'ABCDEF')
  assert.equal(payload.frames_axial[0][1], '123456')
  assert.equal(payload.frames_axial[0][88], '0F0F0F')
})

test('parseLightEffectPayload 在 malformed JSON 时抛出灯效 JSON 格式错误', () => {
  assert.throws(() => parseLightEffectPayload('{bad json'), /灯效 JSON 格式错误/)
})

test('parseLightEffectPayload 在缺少 frames 时抛出 frames 必须是非空数组', () => {
  assert.throws(
    () =>
      parseLightEffectPayload(
        JSON.stringify({
          speed: 2,
          brightness: 100,
          frames_axial: [AXIAL_FRAME],
        }),
      ),
    /frames 必须是非空数组/,
  )
})

test('parseLightEffectPayload 在缺少 frames_axial 和 framesAxial 时抛出 frames_axial 必须是非空数组', () => {
  assert.throws(
    () =>
      parseLightEffectPayload(
        JSON.stringify({
          speed: 2,
          brightness: 100,
          frames: [MATRIX_FRAME],
        }),
      ),
    /frames_axial 必须是非空数组/,
  )
})

test('parseLightEffectPayload 在矩阵帧长度错误时抛出矩阵灯每帧必须包含 230 个颜色', () => {
  assert.throws(
    () =>
      parseLightEffectPayload(
        JSON.stringify({
          speed: 2,
          brightness: 100,
          frames: [MATRIX_FRAME.slice(0, 229)],
          frames_axial: [AXIAL_FRAME],
        }),
      ),
    /矩阵灯每帧必须包含 230 个颜色/,
  )
})

test('parseLightEffectPayload 在轴灯帧长度错误时抛出轴灯每帧必须包含 89 个颜色', () => {
  assert.throws(
    () =>
      parseLightEffectPayload(
        JSON.stringify({
          speed: 2,
          brightness: 100,
          frames: [MATRIX_FRAME],
          frames_axial: [AXIAL_FRAME.slice(0, 88)],
        }),
      ),
    /轴灯每帧必须包含 89 个颜色/,
  )
})

test('parseLightEffectPayload 会 trim description 并保留非空值', () => {
  const payload = parseLightEffectPayload(
    JSON.stringify({
      speed: 2,
      brightness: 100,
      description: '  demo effect  ',
      frames: [MATRIX_FRAME],
      frames_axial: [AXIAL_FRAME],
    }),
  )

  assert.equal(payload.description, 'demo effect')
})

test('parseLightEffectPayload 在 description 不是字符串时抛出明确错误', () => {
  assert.throws(
    () =>
      parseLightEffectPayload(
        JSON.stringify({
          speed: 2,
          brightness: 100,
          description: 123,
          frames: [MATRIX_FRAME],
          frames_axial: [AXIAL_FRAME],
        }),
      ),
    /description 必须是非空字符串/,
  )
})

test('parseLightEffectPayload 在 description 是空字符串时抛出明确错误', () => {
  assert.throws(
    () =>
      parseLightEffectPayload(
        JSON.stringify({
          speed: 2,
          brightness: 100,
          description: '',
          frames: [MATRIX_FRAME],
          frames_axial: [AXIAL_FRAME],
        }),
      ),
    /description 必须是非空字符串/,
  )
})

test('parseLightEffectPayload 在 description 是空白字符串时抛出明确错误', () => {
  assert.throws(
    () =>
      parseLightEffectPayload(
        JSON.stringify({
          speed: 2,
          brightness: 100,
          description: '   ',
          frames: [MATRIX_FRAME],
          frames_axial: [AXIAL_FRAME],
        }),
      ),
    /description 必须是非空字符串/,
  )
})

test('parseLightEffectPayload 在只提供 framesAxial 时会回填到 frames_axial', () => {
  const payload = parseLightEffectPayload(
    JSON.stringify({
      speed: 2,
      brightness: 100,
      frames: [MATRIX_FRAME],
      framesAxial: [AXIAL_FRAME],
    }),
  )

  assert.deepEqual(payload.frames_axial, [AXIAL_FRAME.map((color) => color.replace('#', '').toUpperCase())])
})

test('parseLightEffectPayload 在矩阵颜色非法时抛出带定位信息的错误', () => {
  assert.throws(
    () =>
      parseLightEffectPayload(
        JSON.stringify({
          speed: 2,
          brightness: 100,
          frames: [[MATRIX_FRAME[0], 'XYZ123', ...MATRIX_FRAME.slice(2)]],
          frames_axial: [AXIAL_FRAME],
        }),
      ),
    /frames 第 1 帧第 2 个颜色必须是 6 位十六进制 RGB/,
  )
})

test('parseLightEffectPayload 在轴灯颜色不是字符串时抛出带定位信息的错误', () => {
  assert.throws(
    () =>
      parseLightEffectPayload(
        JSON.stringify({
          speed: 2,
          brightness: 100,
          frames: [MATRIX_FRAME],
          frames_axial: [[123, ...AXIAL_FRAME.slice(1)]],
        }),
      ),
    /frames_axial 第 1 帧第 1 个颜色必须是字符串/,
  )
})

test('parseLightEffectPayload 在 speed 越界时抛出明确错误', () => {
  assert.throws(
    () =>
      parseLightEffectPayload(
        JSON.stringify({
          speed: 0,
          brightness: 100,
          frames: [MATRIX_FRAME],
          frames_axial: [AXIAL_FRAME],
        }),
      ),
    /speed 必须是 1-255 的整数/,
  )
})

test('parseLightEffectPayload 在 brightness 越界时抛出明确错误', () => {
  assert.throws(
    () =>
      parseLightEffectPayload(
        JSON.stringify({
          speed: 2,
          brightness: 256,
          frames: [MATRIX_FRAME],
          frames_axial: [AXIAL_FRAME],
        }),
      ),
    /brightness 必须是 0-255 的整数/,
  )
})

test('stringifyLightEffectPayload 在 speed 为 NaN 或 Infinity 时抛出明确错误', () => {
  for (const speed of [Number.NaN, Number.POSITIVE_INFINITY]) {
    assert.throws(
      () =>
        stringifyLightEffectPayload({
          ...createPayload(),
          speed: speed as number,
        }),
      /speed 必须是 1-255 的整数/,
    )
  }
})

test('stringifyLightEffectPayload 在 brightness 为 NaN 或 Infinity 时抛出明确错误', () => {
  for (const brightness of [Number.NaN, Number.POSITIVE_INFINITY]) {
    assert.throws(
      () =>
        stringifyLightEffectPayload({
          ...createPayload(),
          brightness: brightness as number,
        }),
      /brightness 必须是 0-255 的整数/,
    )
  }
})

test('stringifyLightEffectPayload 输出可 JSON.parse 且等于规范化 payload', () => {
  const parsed = parseLightEffectPayload(
    JSON.stringify({
      speed: 5,
      frames: [MATRIX_FRAME],
      framesAxial: [AXIAL_FRAME],
    }),
  )

  const text = stringifyLightEffectPayload(parsed)
  const reparsed = JSON.parse(text)

  assert.deepEqual(reparsed, {
    speed: 5,
    brightness: 255,
    frames: [MATRIX_FRAME.map((color) => color.replace('#', '').toUpperCase())],
    frames_axial: [AXIAL_FRAME.map((color) => color.replace('#', '').toUpperCase())],
  })
})

