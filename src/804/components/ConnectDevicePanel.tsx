import { useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from '@/src/804/store/hooks'
import {
  getConnectedDevices,
  getSelectedConnectedDevice,
} from '@/src/804/store/devicesSlice'
import {
  reloadConnectedDevices,
  selectConnectedDeviceByPath,
} from '@/src/804/store/devicesThunks'
import { MyButton } from '@/src/804/components/widget/button'
import { Column, Row } from '@/src/804/components/widget/containers'

export const ConnectDevicePanel = () => {
  const dispatch = useAppDispatch()
  const connectedDevices = useAppSelector(getConnectedDevices)
  const selectedDevice = useAppSelector(getSelectedConnectedDevice)
  const [requesting, setRequesting] = useState(false)
  const [message, setMessage] = useState('')

  const deviceList = Object.values(connectedDevices)

  const refreshDevices = async () => {
    setRequesting(true)
    setMessage('')
    try {
      await dispatch(reloadConnectedDevices())
    } catch (error) {
      setMessage(error instanceof Error ? error.message : '连接设备失败')
    } finally {
      setRequesting(false)
    }
  }

  useEffect(() => {
    void refreshDevices()
  }, [])

  return (
    <div
      style={{
        display: 'flex',
        flex: 1,
        minHeight: 0,
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        background:
          'radial-gradient(circle at top, rgba(131, 67, 255, 0.18), transparent 42%), #101010',
      }}
    >
      <Column
        style={{
          width: 'min(620px, calc(100vw - 48px))',
          padding: '32px',
          border: '1px solid rgba(131, 67, 255, 0.32)',
          background: 'rgba(22, 22, 22, 0.96)',
          boxShadow: '0 24px 80px rgba(0, 0, 0, 0.35)',
          gap: '16px',
          overflow: 'hidden',
        }}
      >
        <div style={{ color: '#fff', fontSize: '28px', fontWeight: 600 }}>
          AM Neon 80
        </div>
        <div style={{ color: 'rgba(255,255,255,0.72)', fontSize: '14px' }}>
          请选择已授权的设备，或重新请求 WebHID 授权。
        </div>
        <Row style={{ gap: '12px', alignSelf: 'flex-start' }}>
          <MyButton
            onClick={() => {
              if (!requesting) {
                void refreshDevices()
              }
            }}
            style={{
              width: '140px',
              opacity: requesting ? 0.6 : 1,
              pointerEvents: requesting ? 'none' : 'auto',
            }}
          >
            <div style={{ color: '#fff', fontSize: '12px' }}>
              {requesting ? '连接中...' : '连接 / 刷新'}
            </div>
          </MyButton>
        </Row>

        <Column
          style={{
            width: '100%',
            alignItems: 'stretch',
            gap: '10px',
            maxHeight: '320px',
            overflowY: 'auto',
          }}
        >
          {deviceList.length === 0 ? (
            <div
              style={{
                padding: '18px 16px',
                color: 'rgba(255,255,255,0.72)',
                border: '1px dashed rgba(131, 67, 255, 0.32)',
              }}
            >
              当前没有可用的 Neon80 设备。
            </div>
          ) : (
            deviceList.map((device) => {
              const selectedPath =
                selectedDevice && typeof selectedDevice !== 'string'
                  ? selectedDevice.path
                  : null
              const isSelected = selectedPath === device.path
              return (
                <button
                  key={device.path}
                  type="button"
                  onClick={() => {
                    dispatch(selectConnectedDeviceByPath(device.path))
                  }}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '14px 16px',
                    border: isSelected
                      ? '1px solid rgba(131, 67, 255, 0.9)'
                      : '1px solid rgba(131, 67, 255, 0.22)',
                    background: isSelected
                      ? 'linear-gradient(90deg, rgba(74,56,243,0.28), rgba(131,67,255,0.2))'
                      : 'rgba(255,255,255,0.02)',
                    color: '#fff',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ fontSize: '15px', fontWeight: 600 }}>
                    {device.productName}
                  </div>
                  <div style={{ marginTop: '6px', fontSize: '12px', opacity: 0.7 }}>
                    PID {device.productId} / VID {device.vendorId} / Protocol {device.protocol}
                  </div>
                </button>
              )
            })
          )}
        </Column>

        {message ? (
          <div style={{ color: '#ff8a8a', fontSize: '12px', alignSelf: 'stretch' }}>
            {message}
          </div>
        ) : null}
      </Column>
    </div>
  )
}
