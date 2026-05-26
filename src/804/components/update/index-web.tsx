import { useCallback, useEffect, useState } from 'react'
import './update.css'

const UpdateWeb = () => {
  const [checking, setChecking] = useState(false)

  const checkUpdate = async () => {
    setChecking(true)
    // Web应用的更新检查逻辑
    // 可以检查服务器上的版本信息
    setTimeout(() => {
      setChecking(false)
      alert('Web应用更新请刷新页面或联系管理员')
    }, 1000)
  }

  return (
    <div className="update">
      <div className="update-header">
        <div className="update-title">应用更新</div>
        <div className="update-version">当前版本: Web 1.0.0</div>
      </div>
      <div className="update-body">
        <div className="update-content">
          <button 
            className="btn" 
            onClick={checkUpdate} 
            disabled={checking}
          >
            {checking ? '检查中...' : '检查更新'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default UpdateWeb