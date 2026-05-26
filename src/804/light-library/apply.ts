import type { AppDispatch } from '../store'
import {
  replaceMatrix,
  replaceMatrix2,
  updateBrightness,
  updateBrightness2,
  updateSpeed,
  updateSpeed2,
} from '../store/rgbSlice'
import type { LightEffectPayload } from './types'

export const applyLightEffectPayload = (
  dispatch: AppDispatch,
  payload: LightEffectPayload,
) => {
  dispatch(updateSpeed(payload.speed))
  dispatch(updateBrightness(payload.brightness))
  dispatch(replaceMatrix(payload.frames))
  dispatch(updateSpeed2(payload.speed))
  dispatch(updateBrightness2(payload.brightness))
  dispatch(replaceMatrix2(payload.frames_axial))
}
