import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { KeyboardAPI } from '@/src/804/utils/keyboard-api';
import { keycodesList } from '@/src/804/basicKey';
import { basicKey } from '@/src/804/basicKey';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';

// KeyAction 枚举定义
export const enum KeyAction {
  Tap = 1, // \x01
  Down = 2, // \x02
  Up = 3, // \x03
  Delay = 4, // \x04
  CharacterStream = 5,
}

// 相关常量
const KeyActionPrefix = 1; // \x01
const DelayTerminator = 124; // '|';
const MacroTerminator = 0;

// 类型定义
interface MacroSequenceReaderProps {
  api: KeyboardAPI | null;
  byteToKey: Record<number, string>;
  onSequencesLoaded?: (sequences: any[]) => void;
  onError?: (error: string) => void;
}

interface UseMacroSequenceReaderReturn {
  sequences: any[];
  loading: boolean;
  error: string | null;
  reload: () => Promise<void>;
  safeMacroList: any[];
}

interface UseMacroSequenceWriterReturn {
  saveMacroList: (macroList: any[], macroBufferSize: number) => Promise<any[]>;
  saving: boolean;
  saveError: string | null;
}

// 辅助函数：获取 byteToKey 映射
export const getByteToKey = (basicKeyToByte: Record<string, number>) =>
  Object.keys(basicKeyToByte).reduce((p, n) => {
    const key = basicKeyToByte[n];
    if (key in p) {
      const basicKeycode = keycodesList.find(({code}) => code === n);
      if (basicKeycode) {
        return {...p, [key]: basicKeycode.code};
      }
      return p;
    }
    return {...p, [key]: n};
  }, {} as {[key: number]: string});

// 计算单个宏序列的字节长度
export const calculateMacroByteLength = (sequence: any[]) => {
  let byteCount = 0;
  sequence.forEach((element: [number, string | number]) => {
    switch (element[0]) {
      case KeyAction.Tap:
      case KeyAction.Down:
      case KeyAction.Up:
        // KeyActionPrefix + KeyAction + keycode = 3 bytes
        byteCount += 3;
        break;
      case KeyAction.Delay:
        // KeyActionPrefix + KeyAction + delay string + DelayTerminator
        const delayStr = `${element[1] as number}`;
        byteCount += 2 + delayStr.length + 1; // prefix + action + delay chars + terminator
        break;
      case KeyAction.CharacterStream:
        // 每个字符1个字节
        byteCount += (element[1] as string).length;
        break;
    }
  });
  // 每个宏序列结尾有一个MacroTerminator
  byteCount += 1;
  return byteCount;
};

// 计算所有宏的总字节长度
export const calculateTotalMacroLength = (macroList: any[]) => {
  return macroList.reduce((total, macro) => {
    return total + calculateMacroByteLength(macro);
  }, 0);
};

// 主要的读取函数
const readRawKeycodeSequences = async (
  api: KeyboardAPI,
  byteToKey: Record<number, string>
): Promise<any[]> => {
  const bytes = await api.getMacroBytes();
  const macroCount = await api.getMacroCount();

  let macroId = 0;
  let i = 0;
  const sequences: any[] = [];
  let currentSequence: any = [];

  // If macroCount is 0, macros are disabled
  if (macroCount === 0) {
    throw Error('Macros are disabled');
  }

  while (i < bytes.length && macroId < macroCount) {
    let byte = bytes[i];
    switch (byte) {
      case MacroTerminator:
        sequences[macroId] = currentSequence;
        macroId++;
        currentSequence = [];
        break;
      case KeyActionPrefix:
        byte = bytes[++i];
        switch (byte) {
          case KeyAction.Tap:
            byte = bytes[++i];
            currentSequence.push([
              KeyAction.Tap,
              (byteToKey as any)[byte],
            ]);
            break;
          case KeyAction.Down:
            byte = bytes[++i];
            currentSequence.push([
              KeyAction.Down,
              (byteToKey as any)[byte],
            ]);
            break;
          case KeyAction.Up:
            byte = bytes[++i];
            currentSequence.push([
              KeyAction.Up,
              (byteToKey as any)[byte],
            ]);
            break;
          case KeyAction.Delay:
            let delayBytes = [];
            byte = bytes[++i];
            while (byte !== DelayTerminator && i < bytes.length) {
              delayBytes.push(byte);
              byte = bytes[++i];
            }
            const delayValue = delayBytes.reduce((acc, byte) => {
              acc += String.fromCharCode(byte);
              return acc;
            }, '');
            currentSequence.push([
              KeyAction.Delay,
              parseInt(delayValue),
            ]);
            break;
          default:
            throw `Expected a KeyAction to follow the KeyActionPrefix. Received ${byte} instead.`;
        }
        break;
      default: {
        const char = String.fromCharCode(byte);
        if (
          currentSequence.length &&
          currentSequence[currentSequence.length - 1][0] ===
            KeyAction.CharacterStream
        ) {
          currentSequence[currentSequence.length - 1] = [
            KeyAction.CharacterStream,
            (currentSequence[currentSequence.length - 1][1] as string) + char,
          ];
        } else {
          currentSequence.push([
            KeyAction.CharacterStream,
            char,
          ]);
        }
        break;
      }
    }
    i++;
  }

  return sequences;
};

const normalizeMacroList = (macroList: any[], macroCount: number) =>
  Array.from({ length: macroCount }, (_, index) => macroList[index] ?? []);

// 将宏序列转换为字节数组的函数
export const rawKeycodeSequencesToMacroBytes = (sequences: any[]) => {
  return sequences.flatMap((sequence) => {
    const bytes: number[] = [];
    sequence.forEach((element: [number, string | number]) => {
      switch (element[0]) {
        case KeyAction.Tap:
          bytes.push(
            KeyActionPrefix,
            KeyAction.Tap,
            basicKey[element[1]],
          );
          break;
        case KeyAction.Down:
          bytes.push(
            KeyActionPrefix,
            KeyAction.Down,
            basicKey[element[1]],
          );
          break;
        case KeyAction.Up:
          bytes.push(
            KeyActionPrefix,
            KeyAction.Up,
            basicKey[element[1]],
          );
          break;
        case KeyAction.Delay:
          let delay: string = `${element[1] as number}`;
          bytes.push(
            KeyActionPrefix,
            KeyAction.Delay,
            ...delay.split('').map((char) => char.charCodeAt(0)),
            DelayTerminator,
          );
          break;
        case KeyAction.CharacterStream:
          bytes.push(
            ...(element[1] as string)
              .split('')
              .map((char) => char.charCodeAt(0)),
          );
          break;
      }
    });

    bytes.push(MacroTerminator);
    return bytes;
  });
};

export const saveMacroListWithVerification = async (
  api: KeyboardAPI,
  macroList: any[],
  macroBufferSize: number,
  byteToKey: Record<number, string>,
) => {
  const macroCount = await api.getMacroCount();
  if (macroCount === 0) {
    throw new Error("Macros are disabled");
  }

  const normalizedMacroList = normalizeMacroList(macroList, macroCount);
  const macroBytes = rawKeycodeSequencesToMacroBytes(normalizedMacroList);
  if (macroBytes.length > macroBufferSize) {
    throw new Error("Macro length exceeded");
  }

  await api.setMacroBytes(macroBytes);

  const persistedMacroList = normalizeMacroList(await readRawKeycodeSequences(api, byteToKey), macroCount);
  if (JSON.stringify(persistedMacroList) !== JSON.stringify(normalizedMacroList)) {
    console.error("Macro verification failed", {
      expected: normalizedMacroList,
      actual: persistedMacroList,
    });
    throw new Error("Macro verification failed after write");
  }

  return persistedMacroList;
};

// 宏序列写入 Hook
export const useMacroSequenceWriter = (
  api: KeyboardAPI | null
): UseMacroSequenceWriterReturn => {
  const [saving, setSaving] = useState<boolean>(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const { t } = useTranslation();
  const byteToKey = useMemo(() => getByteToKey(basicKey), []);

  const saveMacroList = useCallback(async (macroList: any[], macroBufferSize: number) => {
    if (!api) {
      const error = 'API not available';
      setSaveError(error);
      throw new Error(error);
    }

    setSaving(true);
    setSaveError(null);

    try {
      // 计算总字节长度
      const totalLength = calculateTotalMacroLength(macroList);
      
      // 校验宏长度是否超过缓冲区大小
      if (totalLength > macroBufferSize) {
        const errorMsg = t("macro_length_exceeded", { max: macroBufferSize, current: totalLength });
        message.error(errorMsg);
        throw new Error('Macro length exceeded');
      }

      return await saveMacroListWithVerification(api, macroList, macroBufferSize, byteToKey);
    
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      console.error('Failed to save macro:', errorMessage);
      setSaveError(errorMessage);
      
      if (!errorMessage.includes('Macro length exceeded')) {
        message.error(t("macro_save_failed"));
      }
      
      throw error;
    } finally {
      setSaving(false);
    }
  }, [api, byteToKey, t]);

  return {
    saveMacroList,
    saving,
    saveError,
  };
};

// React Hook
export const useMacroSequenceReader = (
  api: KeyboardAPI | null,
  byteToKey: Record<number, string>
): UseMacroSequenceReaderReturn => {
  const [sequences, setSequences] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    if (!api || Object.keys(byteToKey).length === 0) {
      setLoading(false);
      setError(null);
      setSequences([]);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const loadedSequences = await readRawKeycodeSequences(api, byteToKey);
      console.log('sequences', loadedSequences);
      setSequences(loadedSequences);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : String(err);
      console.error('Failed to load macro sequences:', errorMessage);
      setError(errorMessage);
      setSequences([]);
    } finally {
      setLoading(false);
    }
  }, [api, byteToKey]);

  // 自动加载
  useEffect(() => {
    if (Object.keys(byteToKey).length > 0) {
      reload();
    }
  }, [byteToKey, reload]);

  // 提供安全的宏列表访问 - 使用 useMemo 避免无限循环
  const safeMacroList = useMemo(() => {
    return sequences.length > 0 ? sequences : [[]];
  }, [sequences]);

  return {
    sequences,
    loading,
    error,
    reload,
    safeMacroList,
  };
};

// React 组件
export const MacroSequenceReader: React.FC<MacroSequenceReaderProps> = ({
  api,
  byteToKey,
  onSequencesLoaded,
  onError,
}) => {
  const { sequences, loading, error, reload } = useMacroSequenceReader(api, byteToKey);

  useEffect(() => {
    if (sequences.length > 0 && onSequencesLoaded) {
      onSequencesLoaded(sequences);
    }
  }, [sequences, onSequencesLoaded]);

  useEffect(() => {
    if (error && onError) {
      onError(error);
    }
  }, [error, onError]);

  // 这个组件主要用于逻辑处理，不渲染UI
  return null;
};

export default MacroSequenceReader;
