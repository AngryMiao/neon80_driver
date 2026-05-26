import {getRecognisedDevices, getVendorProductId} from '../utils/hid-keyboards';
import {extractDeviceInfo, KeyboardAPI} from '../utils/keyboard-api';
import type {AppThunk} from './index';
import {
  clearAllDevices,
  getConnectedDevices,
  getRequestAuthorize,
  getSelectedDevicePath,
  getSupportedIds,
  selectDevice,
  setRequestAuthorize,
  updateConnectedDevices,
} from './devicesSlice';
import type {
  AuthorizedDevice,
  ConnectedDevice,
  ConnectedDevices,
  WebVIADevice,
} from '@/src/804/types/types';
import {createRetry} from '@/src/804/utils/retry';
import {tryForgetDevice} from '@/src/804/shims/node-hid';
import {isAuthorizedDeviceConnected} from '@/src/804/utils/type-predicates';

const selectConnectedDeviceRetry = createRetry(8, 100);

export const selectConnectedDeviceByPath =
  (path: string): AppThunk =>
  async (dispatch, getState) => {
    // await dispatch(reloadConnectedDevices());
    const connectedDevice = getConnectedDevices(getState())[path];
    if (connectedDevice) {
      dispatch(selectConnectedDevice(connectedDevice));
    }
  };

const selectConnectedDevice =
  (connectedDevice: ConnectedDevice): AppThunk =>
  async (dispatch) => {
    const deviceInfo = extractDeviceInfo(connectedDevice);
    try {
      dispatch(selectDevice(connectedDevice));
      // await dispatch(loadMacros(connectedDevice));
      // await dispatch(loadLayoutOptions());

      const {protocol} = connectedDevice;
      // console.log('804.protocl:',protocol);

      // await dispatch(loadKeymapFromDevice(connectedDevice));
      selectConnectedDeviceRetry.clear();
    } catch (e) {
      if (selectConnectedDeviceRetry.retriesLeft()) {
        console.error('Loading device failed - retrying');
        console.error(deviceInfo);
        // dispatch(
        //   logAppError({
        //     message: 'Loading device failed - retrying',
        //     deviceInfo,
        //   }),
        // );
        selectConnectedDeviceRetry.retry(() => {
          dispatch(selectConnectedDevice(connectedDevice));
        });
      } else {
        console.error('All retries failed for attempting connection with device');
        console.error(deviceInfo);
        // dispatch(
        //   logAppError({
        //     message: 'All retries failed for attempting connection with device',
        //     deviceInfo,
        //   }),
        // );
        console.log('Hard resetting device store:', e);
        dispatch(clearAllDevices());
      }
    }
  };

// This scans for potentially compatible devices, filter out the ones that have the correct protocol
// and then optionally will select the first one if the current selection is non-existent
export const reloadConnectedDevices =
  (): AppThunk => async (dispatch, getState) => {
    const state = getState();
    const selectedDevicePath = getSelectedDevicePath(state);
    const requestAuthorize = getRequestAuthorize(state);

    const supportedIds = getSupportedIds(state);

    const getDevices = await getRecognisedDevices(
      supportedIds,
      requestAuthorize,
    );
    const recognisedDevices = getDevices.filter(device =>
      device.productName === 'AM Neon 80' || device.productName === 'AM80-4'
    );
    // console.log('1.804拿到了合法的，可连接的所有设备:',recognisedDevices);

    const protocolVersions = await Promise.all(
      recognisedDevices.map((device) =>
        new KeyboardAPI(device.path).getProtocolVersion(),
      ),
    );

    // console.log('2.804获取到协议版本号:',protocolVersions);

    const recognisedDevicesWithBadProtocol = recognisedDevices.filter(
      (_, i) => protocolVersions[i] === -1,
    );

    // console.log('3.804获取到BadProtocol:',recognisedDevicesWithBadProtocol);

    if (recognisedDevicesWithBadProtocol.length) {
      // Should we exit early??
      recognisedDevicesWithBadProtocol.forEach((device: WebVIADevice) => {
        const deviceInfo = extractDeviceInfo(device);
        console.error('Received invalid protocol version from device');
        console.error(deviceInfo);
      });
    }

    const authorizedDevices: AuthorizedDevice[] = recognisedDevices
      .filter((_, i) => protocolVersions[i] !== -1)
      .map((device, idx) => {
        const {path, productId, vendorId, productName} = device;
        const protocol = protocolVersions[idx];
        return {
          path,
          productId,
          vendorId,
          protocol,
          productName,
          hasResolvedDefinition: false,
          requiredDefinitionVersion: protocol >= 11 ? 'v3' : 'v2',
          vendorProductId: getVendorProductId(
            device.vendorId,
            device.productId,
          ),
        };
      });

    const connectedDevices = authorizedDevices
      // .filter((device, i) =>
      //   isAuthorizedDeviceConnected(device, newDefinitions),
      // )
      .reduce<ConnectedDevices>((devices, device, idx) => {
        devices[device.path] = {
          ...device,
          hasResolvedDefinition: true,
        };
        return devices;
      }, {});

    // Remove authorized devices that we could not find definitions for
    // authorizedDevices
    //   .filter((device) => !isAuthorizedDeviceConnected(device, newDefinitions))
    //   .forEach(tryForgetDevice);

    const validDevicesArr = Object.entries(connectedDevices);
    //2.上面一通操作后把所有设备都连接了
    dispatch(updateConnectedDevices(connectedDevices));

    // If we haven't chosen a selected device yet and there is a valid device, try that
    if (
      (!selectedDevicePath || !connectedDevices[selectedDevicePath]) &&
      validDevicesArr.length > 0
    ) {
      const firstConnectedDevice = validDevicesArr[0][1];

      //3.把第一个连接成功的设备做为选择的设备
      //4.设备什么时候open的？是在new keyboard api时!
      //5.是什么时候把原始的deviceName换成via定义的.json文件里的name的?并没有换，而是在badge.tsx的181行直接使用
      //6.hid.requestDevice通过usagePage: 0xff60,usage: 0x61过滤，所有的vial、via设备都得定义为此
      dispatch(selectConnectedDevice(firstConnectedDevice));
    } else if (validDevicesArr.length === 0) {
      dispatch(selectDevice(null));
      //什么时候会触发这里？当我们把所有设备拔掉后，没有了可连接设备就触发，项目在浏览器跑时要考虑，但是electron项目不需要，故先注释
      // console.log('dispatch(setRequestAuthorize(true));')
      // dispatch(setRequestAuthorize(true));
    }
  };
