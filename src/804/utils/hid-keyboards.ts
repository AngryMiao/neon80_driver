import type {KeyboardDictionary} from '@the-via/reader';
import type {Device, VendorProductIdMap} from '../types/types';
import {canConnect} from './keyboard-api';
import {scanDevices} from './usb-hid';

export function getVendorProductId(vendorId: number, productId: number) {
  // JS bitwise operations is only 32-bit so we lose numbers if we shift too high
  return vendorId * 65536 + productId;//打包后dist/definitions/v3下文件的文件id就是这么算出来的
}

function definitionExists(
  {productId, vendorId}: Device,
  definitions: KeyboardDictionary,
) {
  const definition = definitions[getVendorProductId(vendorId, productId)];
  return definition && (definition.v2 || definition.v3);
}

const idExists = ({productId, vendorId}: Device, vpidMap: VendorProductIdMap) =>
  vpidMap[getVendorProductId(vendorId, productId)];

export const getRecognisedDevices = async (
  vpidMap: VendorProductIdMap,
  requestAuthorize = false,
) => {
  const usbDevices = await scanDevices(requestAuthorize);
  return usbDevices.filter((device) => {
    // const validVendorProduct = idExists(device, vpidMap);
    const validVendorProduct = {"v2":true,"v3":true};
    // attempt connection
    return validVendorProduct && canConnect(device);
  });
};
