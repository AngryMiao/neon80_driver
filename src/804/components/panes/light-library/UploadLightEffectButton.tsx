import React, { useRef, useState } from 'react'
import { MyButton } from '@/src/804/components/widget/button'
import { parseLightEffectPayload } from '@/src/804/light-library/payload'
import { uploadOnlineLightEffect } from '@/src/804/light-library/api-client'
import type { LightEffectDetail } from '@/src/804/light-library/types'

type UploadLightEffectButtonProps = {
  onUploaded: (effect: LightEffectDetail) => void
  onError: (message: string) => void
}

const readFileText = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result ?? ''))
    reader.onerror = () => reject(new Error('读取文件失败'))
    reader.readAsText(file)
  })

export const UploadLightEffectButton = ({
  onUploaded,
  onError,
}: UploadLightEffectButtonProps) => {
  const inputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)

  const handleClick = () => {
    if (uploading) {
      return
    }

    inputRef.current?.click()
  }

  const handleChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const input = event.target
    const file = input.files?.[0]

    if (!file) {
      return
    }

    setUploading(true)

    try {
      const rawText = await readFileText(file)
      const payload = parseLightEffectPayload(rawText)
      const effect = await uploadOnlineLightEffect({
        name: payload.description || file.name.replace(/\.json$/i, ''),
        payloadText: rawText,
      })
      onUploaded(effect)
    } catch (error) {
      onError(error instanceof Error ? error.message : '上传失败')
    } finally {
      setUploading(false)
      input.value = ''
    }
  }

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept="application/json,.json"
        style={{ display: 'none' }}
        onChange={handleChange}
      />
      <MyButton
        onClick={handleClick}
        style={{
          width: '120px',
          height: '32px',
          opacity: uploading ? 0.6 : 1,
          cursor: uploading ? 'not-allowed' : 'pointer',
        }}
      >
        <div style={{ color: '#fff', fontSize: '12px' }}>
          {uploading ? '上传中...' : '上传灯效 JSON'}
        </div>
      </MyButton>
    </>
  )
}
