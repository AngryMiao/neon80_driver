import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Column } from '@/src/804/components/widget/containers'
import { MyButton } from '@/src/804/components/widget/button'
import { LightLibraryPreview } from './LightLibraryPreview'
import { UploadLightEffectButton } from './UploadLightEffectButton'
import type {
  LightEffectSummary,
  LightEffectDetail,
  LightEffectDownloadOrder,
} from '@/src/804/light-library/types'

const PREVIEW_HEIGHT = 59
const LIST_ITEM_PADDING_Y = 12
const LIST_ITEM_HEIGHT = PREVIEW_HEIGHT + LIST_ITEM_PADDING_Y * 2
const LIST_OVERSCAN = 5

const formatDownloadCount = (value: number) => {
  if (value < 1000) {
    return String(value)
  }

  if (value < 10000) {
    return `${(value / 1000).toFixed(1)}k`
  }

  return `${Math.round(value / 1000)}k`
}

type LightEffectListProps = {
  effects: LightEffectSummary[]
  selectedId?: string
  search: string
  loading: boolean
  loadingMore: boolean
  hasMore: boolean
  totalCount: number
  downloadOrder: LightEffectDownloadOrder
  onSearchChange: (value: string) => void
  onRefresh: () => void
  onLoadMore: () => void
  onDownloadOrderChange: (value: LightEffectDownloadOrder) => void
  onSelect: (id: string) => void
  onUploaded: (effect: LightEffectDetail) => void
  onError: (message: string) => void
}

export const LightEffectList = ({
  effects,
  selectedId,
  search,
  loading,
  loadingMore,
  hasMore,
  totalCount,
  downloadOrder,
  onSearchChange,
  onRefresh,
  onLoadMore,
  onDownloadOrderChange,
  onSelect,
  onUploaded,
  onError,
}: LightEffectListProps) => {
  const listRef = useRef<HTMLDivElement | null>(null)
  const [scrollTop, setScrollTop] = useState(0)
  const [viewportHeight, setViewportHeight] = useState(0)

  const handleScroll = () => {
    const container = listRef.current
    if (!container || loading || loadingMore || !hasMore) {
      if (container) {
        setScrollTop(container.scrollTop)
      }
      return
    }

    setScrollTop(container.scrollTop)
    const threshold = container.scrollHeight - container.clientHeight - 160
    if (container.scrollTop >= threshold) {
      onLoadMore()
    }
  }

  useEffect(() => {
    const container = listRef.current
    if (!container) {
      return
    }

    const updateViewportHeight = () => {
      setViewportHeight(container.clientHeight)
    }

    updateViewportHeight()

    const observer = new ResizeObserver(() => updateViewportHeight())
    observer.observe(container)

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const container = listRef.current
    if (!container) {
      return
    }

    container.scrollTop = 0
    setScrollTop(0)
  }, [search, downloadOrder])

  const totalVirtualHeight = effects.length * LIST_ITEM_HEIGHT
  const startIndex = Math.max(0, Math.floor(scrollTop / LIST_ITEM_HEIGHT) - LIST_OVERSCAN)
  const endIndex = Math.min(
    effects.length,
    Math.ceil((scrollTop + Math.max(viewportHeight, LIST_ITEM_HEIGHT)) / LIST_ITEM_HEIGHT) + LIST_OVERSCAN
  )

  const virtualizedEffects = useMemo(
    () => effects.slice(startIndex, endIndex),
    [effects, startIndex, endIndex]
  )

  return (
    <Column
      style={{
        flex: 1,
        width: '360px',
        minWidth: '360px',
        minHeight: 0,
        alignItems: 'stretch',
        padding: '18px 16px 16px 18px',
        borderRight: '1px solid rgba(131, 67, 255, 0.14)',
        background:
          'linear-gradient(180deg, rgba(31, 18, 54, 0.86), rgba(12, 8, 21, 0.78))',
        gap: '12px',
        overflow: 'hidden',
      }}
    >
      <div>
        <div style={{ color: '#ffffff', fontSize: '30px', fontWeight: 760, lineHeight: 1.08 }}>
          灯效库
        </div>
      </div>

      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
        <input
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="搜索线上灯效 / 关键词 / 作者"
          style={{
            flex: 1,
            minWidth: 0,
            borderRadius: '16px',
            border: '1px solid rgba(131, 67, 255, 0.18)',
            background: 'rgba(255, 255, 255, 0.03)',
            color: '#fff',
            fontSize: '12px',
            padding: '10px 14px',
            outline: 'none',
            boxSizing: 'border-box',
          }}
        />
        <MyButton
          onClick={() => onSearchChange('')}
          style={{ width: '56px', height: '40px', flexShrink: 0 }}
        >
          <div style={{ color: '#fff', fontSize: '12px' }}>重置</div>
        </MyButton>
      </div>

      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
        <MyButton onClick={onRefresh} style={{ width: '92px', height: '32px' }}>
          <div style={{ color: '#fff', fontSize: '12px' }}>刷新列表</div>
        </MyButton>
        <UploadLightEffectButton onUploaded={onUploaded} onError={onError} />
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          color: 'rgba(255,255,255,0.48)',
          fontSize: '12px',
          padding: '0 2px',
        }}
      >
        <span>在线灯效 {effects.length}/{totalCount}</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ color: 'rgba(255,255,255,0.62)' }}>下载</span>
          <button
            type="button"
            onClick={() => onDownloadOrderChange('asc')}
            style={{
              border: 'none',
              background: 'transparent',
              color: downloadOrder === 'asc' ? '#ffffff' : 'rgba(255,255,255,0.38)',
              cursor: 'pointer',
              padding: 0,
              fontSize: '12px',
              lineHeight: 1,
            }}
          >
            ↑
          </button>
          <button
            type="button"
            onClick={() => onDownloadOrderChange('desc')}
            style={{
              border: 'none',
              background: 'transparent',
              color: downloadOrder === 'desc' ? '#ffffff' : 'rgba(255,255,255,0.38)',
              cursor: 'pointer',
              padding: 0,
              fontSize: '12px',
              lineHeight: 1,
            }}
          >
            ↓
          </button>
        </div>
      </div>

      <div
        ref={listRef}
        onScroll={handleScroll}
        style={{
          flex: 1,
          minHeight: 0,
          width: '100%',
          overflowY: 'auto',
          overflowX: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {loading ? (
          <div style={{ color: '#ffffff', fontSize: '12px', padding: '16px 0' }}>加载中...</div>
        ) : effects.length === 0 ? (
          <div style={{ color: '#ffffff', fontSize: '12px', padding: '16px 0' }}>暂无线上灯效</div>
        ) : (
          <div style={{ position: 'relative', width: '100%', height: `${totalVirtualHeight}px` }}>
            {virtualizedEffects.map((effect, index) => {
              const itemIndex = startIndex + index
              const selected = effect.id === selectedId
              return (
                <div
                  key={effect.id}
                  onClick={() => onSelect(effect.id)}
                  style={{
                    position: 'absolute',
                    top: `${itemIndex * LIST_ITEM_HEIGHT}px`,
                    left: 0,
                    right: 0,
                    height: `${LIST_ITEM_HEIGHT}px`,
                    display: 'grid',
                    gridTemplateColumns: '126px minmax(0, 1fr)',
                    gap: '14px',
                    padding: '12px 10px 12px 14px',
                    borderBottom: '1px solid rgba(131, 67, 255, 0.1)',
                    background: selected
                      ? 'linear-gradient(90deg, rgba(131, 67, 255, 0.18), rgba(255,255,255,0.02))'
                      : 'transparent',
                    cursor: 'pointer',
                    width: '100%',
                    boxSizing: 'border-box',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      left: 0,
                      top: '14px',
                      bottom: '14px',
                      width: '3px',
                      background: '#8343FF',
                      opacity: selected ? 1 : 0,
                    }}
                  />
                  <div
                    style={{ width: '126px', flexShrink: 0 }}
                  >
                    <LightLibraryPreview payload={effect.previewPayload} compact animate={false} />
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      minWidth: 0,
                      height: `${PREVIEW_HEIGHT}px`,
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        color: '#ffffff',
                        fontSize: '13px',
                        fontWeight: 600,
                        wordBreak: 'break-word',
                      }}
                    >
                      {effect.name}
                    </div>
                    <div
                      style={{
                        color: '#c7c7c7',
                        fontSize: '12px',
                        lineHeight: 1.4,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        minHeight: '0',
                      }}
                    >
                      {effect.previewPayload.description || '线上灯效预览'}
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '8px',
                        color: 'rgba(255,255,255,0.7)',
                        fontSize: '11px',
                      }}
                    >
                      <span>帧数 {effect.frameCount}</span>
                      <span>下载 {formatDownloadCount(effect.downloadCount)}</span>
                      <span>速度 {effect.previewPayload.speed}ms</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
      {!loading && loadingMore && (
        <div
          style={{
            padding: '2px 4px 0',
            color: 'rgba(255,255,255,0.55)',
            fontSize: '12px',
            textAlign: 'center',
          }}
        >
          正在加载更多灯效...
        </div>
      )}
    </Column>
  )
}
