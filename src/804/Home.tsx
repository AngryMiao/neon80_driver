import React, { useEffect } from 'react';
import {ReactNode} from 'react';
import {useAppSelector} from "@/src/804/store/hooks";
import {getConnectedDevices} from "@/src/804/store/devicesSlice";
import { ConnectDevicePanel } from './components/ConnectDevicePanel';
import './index.css';

interface HomeProps {
  hasConnectedDevice: boolean;
  children: ReactNode;
}

export const Home: React.FC<HomeProps> = ({hasConnectedDevice, children}) => {
  const connectedDevices = useAppSelector(getConnectedDevices);

  // useEffect(() => {
  //   if (!hasConnectedDevice) {
  //     // 延迟刷新页面，避免无限刷新循环
  //     const timer = setTimeout(() => {
  //       window.location.reload();
  //     }, 3000); // 3秒后刷新

  //     return () => clearTimeout(timer);
  //   }
  // }, [hasConnectedDevice]);

  return (
    <div className="home-container" style={{display: "flex", flexDirection: "column", height: '100vh', width: '100vw'}}>
      {hasConnectedDevice ? (
        <div
          className="device-connected"
          style={{
            display: 'flex',
            flex: 1,
            minHeight: 0,
            width: '100%',
            height: '100%',
          }}
        >
          {children}
        </div>
      ) : (
        <ConnectDevicePanel />
      )}
    </div>
  );
};
