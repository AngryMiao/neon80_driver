export type LightEffectPayload = {
  speed: number
  brightness: number
  description?: string
  frames: string[][]
  frames_axial: string[][]
}

export type LightEffectSummary = {
  id: string
  name: string
  authorName: string
  frameCount: number
  downloadCount: number
  createdAt: string
  previewPayload: LightEffectPayload
}

export type LightEffectDetail = LightEffectSummary & {
  payload: LightEffectPayload
}

export type LightEffectDownloadOrder = 'desc' | 'asc'

export type LightEffectListResponse = {
  effects: LightEffectSummary[]
  pageSize: number
  pageNumber: number
  count: number
  hasMore: boolean
}

export type UploadLightEffectRequest = {
  name: string
  authorName?: string
  payloadText: string
}
