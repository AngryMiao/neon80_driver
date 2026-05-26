import React, { useState, useEffect, useRef, useCallback } from "react";
import { Select, Input, Radio, Progress, message, Modal, Spin } from "antd";
import { CloseOutlined, PlusCircleOutlined, ArrowDownOutlined, ArrowUpOutlined } from "@ant-design/icons";
import { useTranslation } from "react-i18next";
import "./macro.css";
import { basicKey } from "@/src/804/basicKey";
import { KeyboardAPI } from "@/src/804/utils/keyboard-api";
import { getSelectedKeyboardAPI } from "@/src/804/store/devicesSlice";
import { useAppSelector } from "../../store/hooks";
import {
  useMacroSequenceReader,
  useMacroSequenceWriter,
  KeyAction,
  calculateMacroByteLength,
  calculateTotalMacroLength,
  getByteToKey,
} from "../MacroSequenceReader";
// 浏览器Navigator API (键盘锁定)
declare global {
  interface Navigator {
    keyboard: {
      unlock(): Promise<void>;
      lock(): Promise<void>;
    };
  }
}

const { Option } = Select;
const { Group: RadioGroup, Button: RadioButton } = Radio;

const codeKeys = {
  KeyA: "KC_A",
  KeyB: "KC_B",
  KeyC: "KC_C",
  KeyD: "KC_D",
  KeyE: "KC_E",
  KeyF: "KC_F",
  KeyG: "KC_G",
  KeyH: "KC_H",
  KeyI: "KC_I",
  KeyJ: "KC_J",
  KeyK: "KC_K",
  KeyL: "KC_L",
  KeyM: "KC_M",
  KeyN: "KC_N",
  KeyO: "KC_O",
  KeyP: "KC_P",
  KeyQ: "KC_Q",
  KeyR: "KC_R",
  KeyS: "KC_S",
  KeyT: "KC_T",
  KeyU: "KC_U",
  KeyV: "KC_V",
  KeyW: "KC_W",
  KeyX: "KC_X",
  KeyY: "KC_Y",
  KeyZ: "KC_Z",
  Digit1: "KC_1",
  Digit2: "KC_2",
  Digit3: "KC_3",
  Digit4: "KC_4",
  Digit5: "KC_5",
  Digit6: "KC_6",
  Digit7: "KC_7",
  Digit8: "KC_8",
  Digit9: "KC_9",
  Digit0: "KC_0",
  Enter: "KC_ENT",
  Escape: "KC_ESC",
  Backspace: "KC_BSPC",
  Tab: "KC_TAB",
  Space: "KC_SPC",
  Minus: "KC_MINS",
  Equal: "KC_EQL",
  BracketLeft: "KC_LBRC",
  BracketRight: "KC_RBRC",
  Backslash: "KC_BSLS",
  Semicolon: "KC_SCLN",
  Quote: "KC_QUOT",
  Backquote: "KC_GRV",
  Comma: "KC_COMM",
  Period: "KC_DOT",
  Slash: "KC_SLSH",
  CapsLock: "KC_CAPS",
  F1: "KC_F1",
  F2: "KC_F2",
  F3: "KC_F3",
  F4: "KC_F4",
  F5: "KC_F5",
  F6: "KC_F6",
  F7: "KC_F7",
  F8: "KC_F8",
  F9: "KC_F9",
  F10: "KC_F10",
  F11: "KC_F11",
  F12: "KC_F12",
  PrintScreen: "KC_PSCR",
  ScrollLock: "KC_SLCK",
  Pause: "KC_PAUS",
  Insert: "KC_INS",
  Home: "KC_HOME",
  PageUp: "KC_PGUP",
  Delete: "KC_DEL",
  End: "KC_END",
  PageDown: "KC_PGDN",
  ArrowRight: "KC_RGHT",
  ArrowLeft: "KC_LEFT",
  ArrowDown: "KC_DOWN",
  ArrowUp: "KC_UP",
  NumLock: "KC_NLCK",
  NumpadDivide: "KC_PSLS",
  NumpadMultiply: "KC_PAST",
  NumpadSubtract: "KC_PMNS",
  NumpadAdd: "KC_PPLS",
  NumpadEnter: "KC_PENT",
  Numpad1: "KC_P1",
  Numpad2: "KC_P2",
  Numpad3: "KC_P3",
  Numpad4: "KC_P4",
  Numpad5: "KC_P5",
  Numpad6: "KC_P6",
  Numpad7: "KC_P7",
  Numpad8: "KC_P8",
  Numpad9: "KC_P9",
  Numpad0: "KC_P0",
  NumpadDecimal: "KC_PDOT",
  Menu: "KC_APP",
  ControlLeft: "KC_LCTL",
  ShiftLeft: "KC_LSFT",
  AltLeft: "KC_LALT",
  MetaLeft: "KC_LGUI",
  ControlRight: "KC_RCTL",
  ShiftRight: "KC_RSFT",
  AltRight: "KC_RALT",
  MetaRight: "KC_RGUI",
} as any;

// KeyAction 和相关常量已移至 MacroSequenceReader 组件
const KeyActionPrefix = 1; // \x01
const DelayTerminator = 124; // '|';
const MacroTerminator = 0;

const keyNames = {
  KC_ESC: "Esc",
  KC_A: "A",
  KC_B: "B",
  KC_C: "C",
  KC_D: "D",
  KC_E: "E",
  KC_F: "F",
  KC_G: "G",
  KC_H: "H",
  KC_I: "I",
  KC_J: "J",
  KC_K: "K",
  KC_L: "L",
  KC_M: "M",
  KC_N: "N",
  KC_O: "O",
  KC_P: "P",
  KC_Q: "Q",
  KC_R: "R",
  KC_S: "S",
  KC_T: "T",
  KC_U: "U",
  KC_V: "V",
  KC_W: "W",
  KC_X: "X",
  KC_Y: "Y",
  KC_Z: "Z",
  KC_1: "! 1",
  KC_2: "@ 2",
  KC_3: "# 3",
  KC_4: "$ 4",
  KC_5: "% 5",
  KC_6: "^ 6",
  KC_7: "& 7",
  KC_8: "* 8",
  KC_9: "( 9",
  KC_0: ") 0",
  KC_MINS: "_ -",
  KC_EQL: "+ =",
  KC_GRV: "~ `",
  KC_LBRC: "{ [",
  KC_RBRC: "} ]",
  KC_BSLS: "| \\",
  KC_SCLN: ": ;",
  KC_QUOT: "\" '",
  KC_COMM: "< ,",
  KC_DOT: "> .",
  KC_SLSH: "? /",
  KC_PEQL: "=",
  KC_PCMM: ",",
  KC_F1: "F1",
  KC_F2: "F2",
  KC_F3: "F3",
  KC_F4: "F4",
  KC_F5: "F5",
  KC_F6: "F6",
  KC_F7: "F7",
  KC_F8: "F8",
  KC_F9: "F9",
  KC_F10: "F10",
  KC_F11: "F11",
  KC_F12: "F12",
  KC_PSCR: "Print",
  KC_SLCK: "Scroll",
  KC_PAUS: "Pause",
  KC_TAB: "Tab",
  KC_BSPC: "Bksp",
  KC_INS: "Ins",
  KC_DEL: "Del",
  KC_HOME: "Home",
  KC_END: "End",
  KC_PGUP: "PgUp",
  KC_PGDN: "PgDn",
  KC_NLCK: "N.Lck",
  KC_CAPS: "CapsLk",
  KC_ENT: "Enter",
  KC_P1: "Numpad 1",
  KC_P2: "Numpad 2",
  KC_P3: "Numpad 3",
  KC_P4: "Numpad 4",
  KC_P5: "Numpad 5",
  KC_P6: "Numpad 6",
  KC_P7: "Numpad 7",
  KC_P8: "Numpad 8",
  KC_P9: "Numpad 9",
  KC_P0: "Numpad 0",
  KC_PSLS: "Numpad ÷",
  KC_PAST: "Numpad ×",
  KC_PMNS: "Numpad -",
  KC_PPLS: "Numpad +",
  KC_PDOT: "Numpad .",
  KC_PENT: "N.Ent",
  KC_LSFT: "LShft",
  KC_RSFT: "RShft",
  KC_LCTL: "LCtrl",
  KC_RCTL: "RCtrl",
  KC_LGUI: "LWin",
  KC_RGUI: "RWin",
  KC_LALT: "LAlt",
  KC_RALT: "RAlt",
  KC_SPC: "Space",
  KC_APP: "RApp",
  KC_LEFT: "←",
  KC_DOWN: "↓",
  KC_UP: "↑",
  KC_RGHT: "→",
} as any;

const deepCopy = (object: any) => JSON.parse(JSON.stringify(object));

const MemoInput = React.memo(({ defaultValue, onBlur }: any) => {
  const [value, setValue] = useState(defaultValue);
  return (
    <Input
      value={value}
      onChange={(e: any) => setValue(e.target.value)}
      onBlur={() => onBlur(value)}
      className="time-input"
      suffix="ms"
    />
  );
});

export const Macro = () => {
  const minInterval = 1;
  const maxInterval = 15000;
  const { t } = useTranslation();

  const [macroList, setMacroList] = useState([] as any[]);
  const [macroIndex, setMacroIndex] = useState(0 as any);
  const [macroKey, setMacroKey] = useState([] as any);
  const [macroLength, setMacroLength] = useState(0);
  const [currentMacroLength, setCurrentMacroLength] = useState(0);
  const [macroBufferSize, setMacroBufferSize] = useState(255);
  const [state, setState] = useState("stop");
  const [time, setTime] = useState(0);
  const api = useAppSelector(getSelectedKeyboardAPI) as KeyboardAPI;
  const [byteToKey, setByteToKey] = useState({});

  // 初始化macroList为长度16的数组
  useEffect(() => {
    const initialMacroList = Array(16)
      .fill(null)
      .map(() => []);
    setMacroList(initialMacroList);
    setByteToKey(getByteToKey(basicKey));
  }, []);

  // 使用 MacroSequenceReader hook 获取宏序列数据
  const { safeMacroList, loading, error, reload } = useMacroSequenceReader(api, byteToKey);
  // 使用 MacroSequenceWriter hook 处理保存功能
  const { saveMacroList, saving, saveError } = useMacroSequenceWriter(api);
  // MacroSequenceReader hook 会自动处理宏序列的加载
  useEffect(() => {
    if (safeMacroList.length > 0) {
      console.log("[...safeMacroList[0]]", safeMacroList);

      setMacroKey([...safeMacroList[0]]);
      setMacroList(safeMacroList);
    }
  }, [safeMacroList]);

  const saveActive =
    macroIndex >= 0 && macroList[macroIndex] && JSON.stringify(macroKey) !== JSON.stringify(macroList[macroIndex]);

  const onMacroChange = (index: any) => {
    console.log(index);
    if (macroIndex < 0) return;
    const selectedMacro = macroList[index] || [];
    setMacroKey([...selectedMacro]);
    setMacroIndex(index);
    // 只更新当前选中宏的长度，不需要重新计算总长度
    const currentLength = calculateMacroByteLength(selectedMacro);
    setCurrentMacroLength(currentLength);
  };

  // 进入全屏并锁定键盘或退出全屏解锁键盘
  const setFullScreenAndLock = useCallback(async (isFullScreen: boolean) => {
    if (isFullScreen) {
      await document.documentElement.requestFullscreen();
      await navigator.keyboard.lock();
    } else {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      }
      await navigator.keyboard.unlock();
    }
  }, []);

  // 开始与停止录制
  const toggleRecordStatus = useCallback(
    async (statu: "record" | "stop") => {
      if (statu === "record") {
        await setFullScreenAndLock(true);
        setState("record");
      }
      if (statu === "stop") {
        // 退出全屏并锁定键盘
        setState("stop");
        setFullScreenAndLock(false);
      }
    },
    [state],
  );

  // 处理全屏变化的回调函数
  const handleFullscreenChange = useCallback(() => {
    const fullscreenElement = document.fullscreenElement;
    if (!fullscreenElement && state === "record") {
      setFullScreenAndLock(false);
      setState("stop");
    }
  }, [state]);

  // 监听全屏变化事件,退出全屏时停止录制
  useEffect(() => {
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, [handleFullscreenChange]);

  const onAddMacro = () => {
    toggleRecordStatus("stop");
    if (macroList.length >= 32) {
      message.info(t("macro_num_max"));
      return;
    }
    const newMacroIndex = macroList.length;
    const newMacroKey = [] as any;
    const newMacroList = [...macroList];
    newMacroList.push(newMacroKey);
    setMacroKey(newMacroKey);
    setMacroIndex(newMacroIndex);
    setMacroList(newMacroList);
  };

  const onKeyRemove = (index: any) => {
    const newMacroKey = [...macroKey];
    newMacroKey.splice(index, 1);
    newMacroKey.splice(index, 1);
    setMacroKey(newMacroKey);
  };

  const onIntervalInput = (index: any, time: any) => {
    time = parseInt((time + "").replace(/[^0-9]/g, "")) || 0;
    if (time < minInterval) time = minInterval;
    if (time > maxInterval) time = maxInterval;
    const newMacroKey = [...macroKey];
    newMacroKey[index][1] = Math.floor(time);
    setMacroKey(newMacroKey);
  };

  const onKeyAdd = () => {
    const newMacroKey = [...macroKey];
    newMacroKey.push([2, "KC_A"]);
    newMacroKey.push([4, 50]);
    setMacroKey(newMacroKey);
  };

  const onRemove = () => {
    Modal.confirm({
      title: t("is_del_macro"),
      okText: t("delete"),
      cancelText: t("cancel"),
      centered: true,
      onOk: async () => {
        const newMacroList = [...macroList];
        // 只清除当前宏组的设置，不删除宏组本身
        newMacroList[macroIndex] = [];

        await toggleRecordStatus("stop");

        try {
          // 先保存到设备，成功后再更新状态
          const persistedMacroList = await saveWithMacroList(newMacroList);

          // 保存成功后更新本地状态
          setMacroKey([...(persistedMacroList[macroIndex] || [])]);
          setMacroList(persistedMacroList);
        } catch (error) {
          // 保存失败时不更新本地状态
          console.error("Delete failed:", error);
        }
      },
    });
  };

  const onRecord = async () => {
    setMacroKey([]);
    toggleRecordStatus("record");
  };

  // 保存宏列表的通用函数
  const saveWithMacroList = async (macroListToSave: any[]) => {
    try {
      console.log("macroListToSave", macroListToSave);
      console.log("macroBufferSize", macroBufferSize);
      const persistedMacroList = await saveMacroList(macroListToSave, macroBufferSize);

      // 保存成功后更新状态
      const totalLength = calculateTotalMacroLength(persistedMacroList);
      setMacroLength(totalLength);

      // 更新当前宏的长度
      const currentLength = calculateMacroByteLength(persistedMacroList[macroIndex] || []);
      setCurrentMacroLength(currentLength);
      return persistedMacroList;
    } catch (error) {
      // 错误处理已在 useMacroSequenceWriter 中完成
      throw error;
    }
  };

  const onSave = async () => {
    await toggleRecordStatus("stop");

    const newMacroList = [...macroList];
    newMacroList[macroIndex] = deepCopy(macroKey);

    try {
      // 先保存到设备，成功后再更新状态
      const persistedMacroList = await saveWithMacroList(newMacroList);

      // 保存成功后更新本地状态
      setMacroKey([...(persistedMacroList[macroIndex] || [])]);
      setMacroList(persistedMacroList);
      message.success(t("macro_save_success"));
    } catch (error) {
      // 保存失败时不更新本地状态
      console.error("Save failed:", error);
    }
  };

  const onMacroOk = () => {
    toggleRecordStatus("stop");
    console.log(macroKey);
    console.log(macroIndex);
    console.log(macroList);
  };

  const onKeyDown = useCallback(
    (event: any) => {
      if (state === "record") {
        const downKey = codeKeys[event.code];
        if (!downKey) return;

        const downIndex = macroKey.findLastIndex((item: any) => item[0] === 2 && item[1] === downKey);
        const upIndex = macroKey.findLastIndex((item: any) => item[0] === 3 && item[1] === downKey);

        if (downIndex === -1 || upIndex > downIndex) {
          const newMacroKey = [...macroKey];
          const newTime = new Date().getTime();
          const timeDiff = newTime - time;
          if (newMacroKey.length - 1 >= 0) {
            newMacroKey[newMacroKey.length - 1][1] = timeDiff;
          }
          newMacroKey.push([2, downKey]);
          newMacroKey.push([4, 50]);

          setMacroKey(newMacroKey);
          setTime(newTime);
        }
      }
    },
    [state, macroKey, time, minInterval],
  );

  const onKeyUp = useCallback(
    (event: any) => {
      if (state === "record") {
        const upKey = codeKeys[event.code];
        if (!upKey) return;

        const newMacroKey = [...macroKey];
        const newTime = new Date().getTime();
        let timeDiff = newTime - time;
        if (timeDiff < minInterval) timeDiff = minInterval;
        if (timeDiff > maxInterval) timeDiff = maxInterval;
        if (newMacroKey.length - 1 >= 0) {
          newMacroKey[newMacroKey.length - 1][1] = timeDiff;
        }
        newMacroKey.push([3, upKey]);
        newMacroKey.push([4, 50]);

        setMacroKey(newMacroKey);
        setTime(newTime);
      }
    },
    [state, macroKey, time, minInterval],
  );

  useEffect(() => {
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("keyup", onKeyUp);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("keyup", onKeyUp);
    };
  }, [onKeyDown, onKeyUp]);

  // 监听当前宏内容变化，实时更新长度
  useEffect(() => {
    const currentLength = calculateMacroByteLength(macroKey);
    setCurrentMacroLength(currentLength);
  }, [macroKey]);

  // 监听宏列表变化，更新总长度
  useEffect(() => {
    const totalLength = calculateTotalMacroLength(macroList);
    console.log("macroList", macroList);
    console.log("totalLength", totalLength);
    setMacroLength(totalLength);
  }, [macroList]);

  // 获取宏缓冲区大小
  useEffect(() => {
    const fetchMacroBufferSize = async () => {
      try {
        if (api) {
          const bufferSize = await api.getMacroBufferSize();
          setMacroBufferSize(bufferSize);
        }
      } catch (error) {
        console.error("Failed to get macro buffer size:", error);
      }
    };

    fetchMacroBufferSize();
  }, [api]);

  return (
    <div className="c-macro" style={{ height: "400px", overflow: "auto", position: "relative" }}>
      {/* 加载中遮罩层 */}
      {loading && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(255, 255, 255, 0.1)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            // borderRadius: "8px",
            // animation: "fadeIn 0.3s ease-in-out"
          }}
        >
          <Spin size="large" tip={t("loading_macro_data") || "正在加载宏数据..."} />
        </div>
      )}
      <div className="list" style={{ pointerEvents: state === "record" ? "none" : "auto" }}>
        {macroKey.map((key: any, index: any) => (
          <div className="fields" key={`${key}-${index}`}>
            {key[0] === 4 ? (
              index === macroKey.length - 1 ? (
                state !== "record" && <PlusCircleOutlined className="key-add" onClick={onKeyAdd} />
              ) : (
                <>
                  --
                  <div className="field time">
                    <MemoInput defaultValue={key[1]} onBlur={(time: any) => onIntervalInput(index, time)} />
                  </div>
                  -----
                </>
              )
            ) : (
              <div className="field">
                <Input
                  value={key[1]}
                  readOnly
                  className="key-input"
                  addonBefore={
                    key[0] === 2 ? (
                      <ArrowDownOutlined
                        onClick={() => {
                          const newMacroKey = [...macroKey];
                          newMacroKey[index][0] = 3;
                          setMacroKey(newMacroKey);
                        }}
                      />
                    ) : (
                      <ArrowUpOutlined
                        onClick={() => {
                          const newMacroKey = [...macroKey];
                          newMacroKey[index][0] = 2;
                          setMacroKey(newMacroKey);
                        }}
                      />
                    )
                  }
                  addonAfter={
                    <Select
                      className="key-select"
                      value={key[1]}
                      onChange={(value: any) => {
                        const newMacroKey = [...macroKey];
                        newMacroKey[index][1] = value;
                        setMacroKey(newMacroKey);
                      }}
                      popupMatchSelectWidth={120}
                      placement="topRight"
                    >
                      {Object.entries(codeKeys).map(
                        ([key, keyItem]: any) =>
                          key && (
                            <Option value={keyItem} key={`key-${key}`} style={{ textAlign: "center" }}>
                              {keyNames[keyItem]}
                            </Option>
                          ),
                      )}
                    </Select>
                  }
                />
                {state !== "record" && <CloseOutlined className="key-remove" onClick={() => onKeyRemove(index)} />}
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="buttons">
        <div className="macro-field">
          <Select
            value={macroIndex}
            disabled={state === "record"}
            className="macro-select"
            onChange={onMacroChange}
            placeholder={t("pls_add_macro")}
          >
            {macroList.map((macroKey: any, index: any) => (
              <Option value={index} key={`macro_key-${index}`}>
                M{index}
              </Option>
            ))}
          </Select>
        </div>
        <RadioGroup className="radio-group" value="none" size="large">
          {/* <RadioButton disabled={state === "record"} onClick={onAddMacro}>
            {t("添加宏")}
          </RadioButton> */}
          <RadioButton disabled={state === "record" || macroIndex < 0} onClick={onRemove}>
            {t("macro_delete")}
          </RadioButton>
          {state === "stop" && (
            <RadioButton disabled={macroIndex < 0} onClick={onRecord}>
              {t("recording")} ●
            </RadioButton>
          )}
          {state === "record" && (
            <RadioButton
              disabled={macroIndex < 0}
              className={state === "record" ? "active" : ""}
              onClick={() => toggleRecordStatus("stop")}
            >
              {t("stop")} ■
            </RadioButton>
          )}
          <RadioButton className={saveActive ? "active" : ""} disabled={macroIndex < 0} onClick={onSave}>
            {t("save")}
          </RadioButton>
          {false && (
            <RadioButton disabled={macroIndex < 0} onClick={onMacroOk}>
              {t("replace")}
            </RadioButton>
          )}
        </RadioGroup>
        <div style={{ display: "flex", alignItems: "center", width: "100%" }}>
          <Progress
            className="progress"
            strokeColor={{
              "0%": "rgb(255, 80, 30)",
              "100%": "rgb(255, 80, 30)",
            }}
            percent={Math.ceil(Math.min((macroLength / macroBufferSize) * 100, 100))}
            status="active"
            style={{ flex: 1 }}
          />
          {/* <div style={{ marginLeft: '10px', whiteSpace: 'nowrap' }}>
             {t('current')}: {currentMacroLength} {t('bytes')} / {t('total')}: {macroLength}/{macroBufferSize} {t('bytes')}
           </div> */}
        </div>
      </div>
    </div>
  );
};
