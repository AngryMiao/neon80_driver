import React, {useEffect} from 'react';
import {Pane} from "@/src/804/components/widget/containers";
import {useAppSelector} from "@/src/804/store/hooks";
import {
  getFirmwareVersion,
  getSelectedConnectedDevice,
  getSelectedKeyboardAPI,
  setFirmwareVersion
} from "@/src/804/store/devicesSlice";
import {KeyboardAPI} from "@/src/804/utils/keyboard-api";
import {useDispatch} from "react-redux";
import {useTranslation} from "react-i18next";

export const Firmware = () => {
  const api = useAppSelector(getSelectedKeyboardAPI) as KeyboardAPI;
  const selectedConnectedDevice = useAppSelector(getSelectedConnectedDevice);
  const firmwareVersion = useAppSelector(getFirmwareVersion);
  const dispatch = useDispatch();

  useEffect(() => {
    api?.getFirmwareVersion().then(data => {
      dispatch(setFirmwareVersion(data[3].toString()+'.'+data[4].toString()+'.'+data[5].toString()));
    });
  }, []);
  const { t, i18n } = useTranslation();

  return (
    <Pane>
      <div style={{
        justifyContent: 'start',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'start',
        height: '100%',
        width: '100%'
      }}>
        <div style={{color: "#fff", marginLeft: '50px', marginTop: '0px', alignSelf: 'start'}}>
          {(selectedConnectedDevice && typeof selectedConnectedDevice !== 'string') ? selectedConnectedDevice.productName : 'Unconnected device'}
        </div>
        <div style={{color: "#ffffff", fontSize: '13px', marginLeft: '50px', marginTop: '20px'}}>
          {t('firmware')}
        </div>
        <Pane style={{alignSelf: 'center'}}>
          <div style={{color: "#3c3c3c", fontSize: '21px'}}>
            {`Version：${firmwareVersion}`}
          </div>
        </Pane>
      </div>
    </Pane>
  );
};
