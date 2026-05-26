import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Column, Pane } from '@/src/804/components/widget/containers'
import {
  getOnlineLightEffect,
  listOnlineLightEffects,
} from '@/src/804/light-library/api-client'
import type {
  LightEffectDownloadOrder,
  LightEffectDetail,
  LightEffectSummary,
} from '@/src/804/light-library/types'
import { LightEffectDetail as LightEffectDetailPanel } from './light-library/LightEffectDetail'
import { LightEffectList } from './light-library/LightEffectList'

const PAGE_SIZE = 20

const mergeEffects = (
  current: LightEffectSummary[],
  next: LightEffectSummary[]
) => {
  const seen = new Set(current.map((effect) => effect.id))
  const appended = next.filter((effect) => !seen.has(effect.id))
  return current.concat(appended)
}

const sortEffects = (
  effects: LightEffectSummary[],
  downloadOrder: LightEffectDownloadOrder
) => {
  const direction = downloadOrder === 'asc' ? 1 : -1

  return [...effects].sort((left, right) => {
    if (left.downloadCount !== right.downloadCount) {
      return (left.downloadCount - right.downloadCount) * direction
    }

    const leftTime = Date.parse(left.createdAt) || 0
    const rightTime = Date.parse(right.createdAt) || 0
    return rightTime - leftTime
  })
}

export const Library = () => {
  const [effects, setEffects] = useState<LightEffectSummary[]>([])
  const [selectedEffect, setSelectedEffect] = useState<LightEffectDetail>()
  const [search, setSearch] = useState('')
  const [downloadOrder, setDownloadOrder] = useState<LightEffectDownloadOrder>('desc')
  const [totalCount, setTotalCount] = useState(0)
  const [hasMore, setHasMore] = useState(false)
  const [loading, setLoading] = useState(false)
  const [loadingMore, setLoadingMore] = useState(false)
  const [message, setMessage] = useState('')
  const latestListRequestId = useRef(0)
  const latestDetailRequestId = useRef(0)
  const selectedEffectIdRef = useRef<string>()
  const nextPageNumberRef = useRef(1)

  const loadEffects = useCallback(async (
    nextSearch: string,
    pageNumber = 1,
    nextDownloadOrder: LightEffectDownloadOrder = 'desc'
  ) => {
    const requestId = latestListRequestId.current + 1
    latestListRequestId.current = requestId
    const shouldAppend = pageNumber > 1

    if (shouldAppend) {
      setLoadingMore(true)
    } else {
      setLoading(true)
      setMessage('')
    }

    try {
      const response = await listOnlineLightEffects({
        search: nextSearch,
        pageNumber,
        pageSize: PAGE_SIZE,
        downloadOrder: nextDownloadOrder,
      })
      if (latestListRequestId.current !== requestId) {
        return
      }

      nextPageNumberRef.current = response.pageNumber + 1
      setTotalCount(response.count)
      setHasMore(response.hasMore)

      const nextEffects = response.effects

      setEffects((current) => (
        shouldAppend ? mergeEffects(current, response.effects) : response.effects
      ))

      if (shouldAppend) {
        return
      }

      const selectedId = selectedEffectIdRef.current
      if (selectedId && nextEffects.some((effect) => effect.id === selectedId)) {
        return
      }

      const firstEffect = nextEffects[0]
      if (!firstEffect) {
        selectedEffectIdRef.current = undefined
        latestDetailRequestId.current += 1
        setSelectedEffect(undefined)
        return
      }

      const detailRequestId = latestDetailRequestId.current + 1
      latestDetailRequestId.current = detailRequestId
      selectedEffectIdRef.current = firstEffect.id
      setSelectedEffect(undefined)

      const detail = await getOnlineLightEffect(firstEffect.id)
      if (
        latestListRequestId.current === requestId &&
        latestDetailRequestId.current === detailRequestId &&
        selectedEffectIdRef.current === firstEffect.id
      ) {
        setSelectedEffect(detail)
      }
    } catch (error) {
      if (latestListRequestId.current === requestId) {
        setMessage(error instanceof Error ? error.message : shouldAppend ? '加载更多灯效失败' : '加载灯效失败')
      }
    } finally {
      if (latestListRequestId.current === requestId) {
        if (shouldAppend) {
          setLoadingMore(false)
        } else {
          setLoading(false)
        }
      }
    }
  }, [])

  useEffect(() => {
    void loadEffects('', 1, 'desc')
  }, [loadEffects])

  const handleSelect = async (id: string) => {
    const requestId = latestDetailRequestId.current + 1
    latestDetailRequestId.current = requestId
    selectedEffectIdRef.current = id
    setMessage('')

    try {
      const detail = await getOnlineLightEffect(id)
      if (
        latestDetailRequestId.current === requestId &&
        selectedEffectIdRef.current === id
      ) {
        setSelectedEffect(detail)
      }
    } catch (error) {
      if (
        latestDetailRequestId.current === requestId &&
        selectedEffectIdRef.current === id
      ) {
        setMessage(error instanceof Error ? error.message : '加载灯效详情失败')
      }
    }
  }

  const handleSearchChange = (value: string) => {
    setSearch(value)
    nextPageNumberRef.current = 1
    void loadEffects(value, 1, downloadOrder)
  }

  const handleLoadMore = () => {
    if (loading || loadingMore || !hasMore) {
      return
    }

    void loadEffects(search, nextPageNumberRef.current, downloadOrder)
  }

  const handleDownloadOrderChange = (nextOrder: LightEffectDownloadOrder) => {
    if (nextOrder === downloadOrder) {
      return
    }

    setDownloadOrder(nextOrder)
    nextPageNumberRef.current = 1
    void loadEffects(search, 1, nextOrder)
  }

  const handleUploaded = (effect: LightEffectDetail) => {
    setEffects((current) => [effect, ...current.filter((item) => item.id !== effect.id)])
    setTotalCount((current) => current + 1)
    selectedEffectIdRef.current = effect.id
    setSelectedEffect(effect)
    void handleSelect(effect.id)
  }

  const handleDownloaded = (id: string) => {
    setEffects((current) => {
      const next = current.map((effect) => (
        effect.id === id
          ? { ...effect, downloadCount: effect.downloadCount + 1 }
          : effect
      ))

      return sortEffects(next, downloadOrder)
    })

    setSelectedEffect((current) => (
      current && current.id === id
        ? { ...current, downloadCount: current.downloadCount + 1 }
        : current
    ))
  }

  return (
    <Pane
      style={{
        height: '100%',
        flex: 1,
        minHeight: 0,
        justifyContent: 'flex-start',
        alignItems: 'stretch',
        overflow: 'hidden',
      }}
    >
      <Column
        style={{
          flex: 1,
          alignItems: 'stretch',
          justifyContent: 'flex-start',
          width: '100%',
          height: '100%',
          minHeight: 0,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '360px minmax(0, 1fr)',
            gap: '0',
            flex: 1,
            width: '100%',
            minHeight: 0,
            border: '1px solid rgba(131, 67, 255, 0.18)',
            borderRadius: '0',
            background: 'linear-gradient(180deg, rgba(20, 12, 34, 0.92), rgba(9, 6, 15, 0.96))',
            boxShadow: '0 24px 80px rgba(0, 0, 0, 0.35)',
            overflow: 'hidden',
          }}
        >
          <LightEffectList
            effects={effects}
            selectedId={selectedEffect?.id}
            search={search}
            loading={loading}
            loadingMore={loadingMore}
            hasMore={hasMore}
            totalCount={totalCount}
            downloadOrder={downloadOrder}
            onSearchChange={handleSearchChange}
            onRefresh={() => void loadEffects(search, 1, downloadOrder)}
            onLoadMore={handleLoadMore}
            onDownloadOrderChange={handleDownloadOrderChange}
            onSelect={handleSelect}
            onUploaded={handleUploaded}
            onError={setMessage}
          />
          <LightEffectDetailPanel
            effect={selectedEffect}
            onError={setMessage}
            onDownloaded={handleDownloaded}
          />
        </div>
        {message && (
          <div style={{ color: '#ff8a8a', fontSize: '12px', padding: '8px 12px' }}>
            {message}
          </div>
        )}
      </Column>
    </Pane>
  )
}
