import React, { useEffect, useRef, useState } from 'react'
import { Column } from '@/src/804/components/widget/containers'
import { MyButton } from '@/src/804/components/widget/button'
import {
  LIGHT_LIBRARY_PREVIEW_BASE_HEIGHT,
  LIGHT_LIBRARY_PREVIEW_BASE_WIDTH,
  LightLibraryPreview,
} from './LightLibraryPreview'
import { downloadOnlineLightEffect } from '@/src/804/light-library/api-client'
import { pushLightEffectToDevice } from '@/src/804/light-library/device-push'
import { queueLightLibraryEditorApply } from '@/src/804/light-library/editor-bridge'
import { parseLightEffectPayload } from '@/src/804/light-library/payload'
import type { LightEffectDetail as LightEffectDetailType } from '@/src/804/light-library/types'
import { useAppSelector } from '@/src/804/store/hooks'
import {
  getSelectedConnectedDevice,
  getSelectedKeyboardAPI,
} from '@/src/804/store/devicesSlice'
import { useLocation } from 'wouter'

const formatCreatedAt = (value: string) => {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) {
    return value
  }

  return date.toLocaleString('zh-CN', { hour12: false })
}

const sanitizeDownloadName = (name: string) => {
  const sanitized = name
    .replace(/[\\/:*?"<>|\x00-\x1F]/g, '_')
    .replace(/[. ]+$/g, '')
    .trim()

  return sanitized || '804-light-effect'
}

type LightEffectDetailProps = {
  effect?: LightEffectDetailType
  onError: (message: string) => void
  onDownloaded: (id: string) => void
}

export const LightEffectDetail = ({
  effect,
  onError,
  onDownloaded,
}: LightEffectDetailProps) => {
  const [, navigate] = useLocation()
  const api = useAppSelector(getSelectedKeyboardAPI)
  const selectedConnectedDevice = useAppSelector(getSelectedConnectedDevice)
  const [actionLoading, setActionLoading] = useState<'download' | 'push' | null>(null)
  const previewHostRef = useRef<HTMLDivElement | null>(null)
  const [previewScale, setPreviewScale] = useState(0.9)

  useEffect(() => {
    const host = previewHostRef.current
    if (!host) {
      return
    }

    const updateScale = () => {
      const nextWidth = host.clientWidth
      const nextHeight = host.clientHeight
      if (!nextWidth || !nextHeight) {
        return
      }

      const widthScale = nextWidth / LIGHT_LIBRARY_PREVIEW_BASE_WIDTH
      const heightScale = nextHeight / LIGHT_LIBRARY_PREVIEW_BASE_HEIGHT
      const nextScale = Math.min(0.9, widthScale, heightScale)
      setPreviewScale(nextScale)
    }

    updateScale()

    const observer = new ResizeObserver(() => updateScale())
    observer.observe(host)

    return () => observer.disconnect()
  }, [])

  const handleDownload = async () => {
    if (!effect) {
      return
    }

    setActionLoading('download')

    try {
      const payloadText = await downloadOnlineLightEffect(effect.id)
      const blob = new Blob([payloadText], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const anchor = document.createElement('a')
      anchor.href = url
      anchor.download = `${sanitizeDownloadName(effect.name)}.json`
      document.body.appendChild(anchor)
      anchor.click()
      document.body.removeChild(anchor)
      URL.revokeObjectURL(url)
      onDownloaded(effect.id)
    } catch (error) {
      onError(error instanceof Error ? error.message : '下载失败')
    } finally {
      setActionLoading(null)
    }
  }

  const handleApply = () => {
    if (!effect) {
      return
    }

    queueLightLibraryEditorApply(effect.payload)
    navigate('/rgb')
  }

  const handlePush = async () => {
    if (!effect) {
      return
    }

    if (!api || !selectedConnectedDevice) {
      onError('请先连接设备')
      return
    }

    setActionLoading('push')

    try {
      const payload = parseLightEffectPayload(JSON.stringify(effect.payload))
      await pushLightEffectToDevice({
        api,
        payload,
        startChannel: 1,
      })
    } catch (error) {
      onError(error instanceof Error ? error.message : '下发失败')
    } finally {
      setActionLoading(null)
    }
  }

  if (!effect) {
    return (
      <Column
        style={{
          flex: 1,
          justifyContent: 'center',
          color: '#ffffff',
          padding: '24px',
          alignItems: 'center',
        }}
      >
        <div style={{ fontSize: '14px' }}>请选择一个灯效</div>
      </Column>
    )
  }

  return (
    <Column
      style={{
        flex: 1,
        alignItems: 'stretch',
        padding: '24px 24px 24px 24px',
        gap: '18px',
        justifyContent: 'flex-start',
        background:
          'radial-gradient(circle at 52% 0%, rgba(131, 67, 255, 0.1), transparent 28%), linear-gradient(180deg, rgba(10, 7, 18, 0.84), rgba(8, 6, 13, 0.76))',
      }}
    >
      <div style={{ color: '#ffffff', fontSize: '20px', fontWeight: 700 }}>
        {effect.name}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) 292px',
          gap: '16px',
          alignItems: 'start',
          flex: 1,
          minHeight: 0,
        }}
      >
        <div
          ref={previewHostRef}
          style={{
            position: 'relative',
            minHeight: 0,
            height: '100%',
            overflow: 'hidden',
            width: '100%',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <LightLibraryPreview payload={effect.payload} scale={previewScale} />
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            minWidth: 0,
            paddingTop: '4px',
          }}
        >
          <div
            style={{
              paddingBottom: '14px',
              borderBottom: '1px solid rgba(131, 67, 255, 0.08)',
            }}
          >
            <div style={{ color: 'rgba(255,255,255,0.46)', fontSize: '12px', marginBottom: '6px' }}>
              作者
            </div>
            <div style={{ color: '#ffffff', fontSize: '18px', fontWeight: 760 }}>
              {effect.authorName || '匿名'}
            </div>
          </div>
          <div
            style={{
              paddingBottom: '14px',
              borderBottom: '1px solid rgba(131, 67, 255, 0.08)',
            }}
          >
            <div style={{ color: 'rgba(255,255,255,0.46)', fontSize: '12px', marginBottom: '6px' }}>
              更新时间
            </div>
            <div style={{ color: '#ffffff', fontSize: '18px', fontWeight: 760 }}>
              {formatCreatedAt(effect.createdAt)}
            </div>
          </div>

          <div
            style={{
              paddingBottom: '14px',
              borderBottom: '1px solid rgba(131, 67, 255, 0.08)',
            }}
          >
            <div style={{ color: 'rgba(255,255,255,0.46)', fontSize: '12px', marginBottom: '6px' }}>
              操作
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              <MyButton onClick={handleDownload} style={{ width: '100px', height: '32px' }}>
                <div style={{ color: '#fff', fontSize: '12px' }}>
                  {actionLoading === 'download' ? '下载中...' : '下载 JSON'}
                </div>
              </MyButton>
              <MyButton onClick={handleApply} style={{ width: '120px', height: '32px' }}>
                <div style={{ color: '#fff', fontSize: '12px' }}>应用到编辑器</div>
              </MyButton>
              <MyButton onClick={handlePush} style={{ width: '120px', height: '32px' }}>
                <div style={{ color: '#fff', fontSize: '12px' }}>
                  {actionLoading === 'push' ? '下发中...' : '下发设备'}
                </div>
              </MyButton>
            </div>
          </div>

          <div
            style={{
              color: '#c7c7c7',
              fontSize: '13px',
              lineHeight: 1.65,
            }}
          >
            {effect.payload.description || '右侧以模拟键盘作为视觉核心，参数只做轻标签。'}
          </div>
        </div>
      </div>
    </Column>
  )
}
