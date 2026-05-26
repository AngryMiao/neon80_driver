import type {
  LightEffectDetail,
  LightEffectDownloadOrder,
  LightEffectListResponse,
  UploadLightEffectRequest,
} from './types'
import { getLightLibraryBaseUrl } from './base-url'

const buildApiUrl = (path: string) => `${getLightLibraryBaseUrl()}${path}`

const parseJsonResponse = async <T>(response: Response): Promise<T> => {
  if (!response.ok) {
    const body = await response.json().catch(() => ({ message: '请求失败' }))
    throw new Error(typeof body.message === 'string' ? body.message : '请求失败')
  }

  return response.json() as Promise<T>
}

type ListOnlineLightEffectsParams = {
  search: string
  pageNumber: number
  pageSize: number
  downloadOrder: LightEffectDownloadOrder
}

export const listOnlineLightEffects = async ({
  search,
  pageNumber,
  pageSize,
  downloadOrder,
}: ListOnlineLightEffectsParams): Promise<LightEffectListResponse> => {
  const params = new URLSearchParams()
  if (search.trim()) {
    params.set('q', search.trim())
  }
  params.set('page_number', String(pageNumber))
  params.set('page_size', String(pageSize))
  params.set('download_order', downloadOrder)

  const response = await fetch(
    buildApiUrl(`/api/804/light-effects${params.size ? `?${params.toString()}` : ''}`)
  )
  return parseJsonResponse<LightEffectListResponse>(response)
}

export const getOnlineLightEffect = async (
  id: string
): Promise<LightEffectDetail> => {
  const encodedId = encodeURIComponent(id)
  const response = await fetch(buildApiUrl(`/api/804/light-effects/${encodedId}`))
  const body = await parseJsonResponse<{ effect: LightEffectDetail }>(response)
  return body.effect
}

export const uploadOnlineLightEffect = async (
  request: UploadLightEffectRequest
): Promise<LightEffectDetail> => {
  const response = await fetch(buildApiUrl('/api/804/light-effects'), {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(request),
  })
  const body = await parseJsonResponse<{ effect: LightEffectDetail }>(response)
  return body.effect
}

export const downloadOnlineLightEffect = async (id: string): Promise<string> => {
  const encodedId = encodeURIComponent(id)
  const response = await fetch(
    buildApiUrl(`/api/804/light-effects/${encodedId}/download`),
    { method: 'POST' },
  )
  if (!response.ok) {
    const body = await response.json().catch(() => ({ message: '下载失败' }))
    throw new Error(typeof body.message === 'string' ? body.message : '下载失败')
  }

  return response.text()
}
