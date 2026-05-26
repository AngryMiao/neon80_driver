import {useDispatch} from 'react-redux';
import {useAppSelector} from '../../store/hooks';
import {Column, Pane, Row} from "@/src/804/components/widget/containers";
import React, {useEffect, useRef, useState} from "react";
import './key-remap.css';
import {Flex, Modal, message, Tabs} from 'antd';


import "react-image-crop/dist/ReactCrop.css";
import bg_keyboard from "@/src/804/assets/bg_keyboard.png";
import {MyButton, MyButton2} from "@/src/804/components/widget/button";
import {getSelectedConnectedDevice, getSelectedKeyboardAPI} from "@/src/804/store/devicesSlice";
import {getCurrentSelectedKey, getMap, setCurrentSelectedKey, setKey, setSelected} from "@/src/804/store/remapSlice";
import {keyDefinitionsData2} from "@/src/804/keyDefinitionsData2";
import {keyDefinitionsData3} from "@/src/804/keyDefinitionsData3";
import {key} from "@/src/804/key";
import {KeyboardAPI} from "@/src/804/utils/keyboard-api";
import {keyDefinitionsData} from "@/src/804/keyDefinitionsData";
import {keyDefinitionsData4} from "@/src/804/keyDefinitionsData4";
import {keyDefinitionsData5} from "@/src/804/keyDefinitionsData5";
import {keyDefinitionsData6} from "@/src/804/keyDefinitionsData6";
import {ExclamationCircleFilled} from "@ant-design/icons";
import {keyDefinitionsDataReset} from "@/src/804/keyDefinitionsDataReset";
import {keyDefinitionsDataReset2} from "@/src/804/keyDefinitionsDataReset2";
import {useTranslation} from "react-i18next";
import {Macro} from "@/src/804/components/panes/macro";

export const KeyRemap = () => {
  const [currentLayer, setCurrentLayer] = useState(1);
  const [currentSelectedIndex, setCurrentSelectedIndex] = useState(-1);
  const dispatch = useDispatch();
  const api = useAppSelector(getSelectedKeyboardAPI) as KeyboardAPI;
  const selectedConnectedDevice = useAppSelector(getSelectedConnectedDevice);
  const map = useAppSelector(getMap);
  const currentSelectedKey = useAppSelector(getCurrentSelectedKey);
  const num = 87;
  const handleReadRawMatrix = async () => {
    const keymap = await api?.readRawMatrix({
      rows: 5,
      cols: 14,
    }, 0);
    console.log(keymap);
  };

  const handleReadRawMatrix2 = async () => {
    const keymap = await api?.getKey(0, 5, 12);
    console.log(keymap);
  };

  const handleReadRawMatrix3 = async () => {
    console.log("keymap");
    const keymap = await api?.getProtocolVersion();
    console.log(keymap);
  };


  useEffect(() => {
    //以下两种循环方式都可以
    // for (let index2 = 0; index2 < map.length; index2++) {
    //   map[index2].forEach((item, index) => {
    //     api?.getKey(index2, item.row, item.col).then(keymap => {
    //       console.log('获取layer:'+index2+',row:'+item.row+',col:'+item.col+'成功:'+keymap+',默认key是:'+item.key);
    //       dispatch(setKey({index: index, key: keymap, layer: index2}));
    //     });
    //   });
    // }
    map.forEach((item, index2) => {
      item.forEach((item, index) => {
        api?.getKey(index2, item.row, item.col).then(keymap => {
          // console.log('获取layer:' + index2 + ',row:' + item.row + ',col:' + item.col + '成功:' + keymap + ',默认key是:' + item.key);
          dispatch(setKey({index: index, key: keymap, layer: index2}));
        });
      });
    });
  }, []);
  const keyBoxes = Array.from({length: num}, (_, index) => (
    <div className="key-border" key={index} style={{
      width: parseFloat(map[currentLayer - 1][index]['width'].slice(0, -2)) * 1.15,
      height: parseFloat(map[currentLayer - 1][index]['height'].slice(0, -2)) * 1.15,
      border: map[currentLayer - 1][index]['isSelected'] ? '1.5px solid #ff0000' : '1.5px #393d41 solid',
      cursor: 'pointer',
      position: 'absolute',
      top: parseFloat(map[currentLayer - 1][index]['top'].slice(0, -2)) * 1.05,
      left: parseFloat(map[currentLayer - 1][index]['left'].slice(0, -2)) * 1.05,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: key[map[currentLayer - 1][index]['key']]?.justifyContent,
      alignItems: key[map[currentLayer - 1][index]['key']]?.alignItems,
    }} onMouseDown={() => handleSquareClick(index)}>
      <div style={{
        color: key[map[currentLayer - 1][index]['key']]?.fontColor,
        marginLeft: key[map[currentLayer - 1][index]['key']]?.alignItems === 'start' ? '2px' : '0px',
        fontSize: key[map[currentLayer - 1][index]['key']]?.fontSize
      }}>
        {key[map[currentLayer - 1][index]['key']]?.show.split('\n').map((line: string, index: number) => (
          <React.Fragment key={index}>
            {line}
            <br/>
          </React.Fragment>
        ))}
      </div>
    </div>
  ));

  const keyBoxes2 = Array.from({length: keyDefinitionsData2.length}, (_, index) => (
    <div className="key-border" key={index} style={{
      width: parseFloat(keyDefinitionsData2[index]['width'].slice(0, -2)) * 1.0,
      height: parseFloat(keyDefinitionsData2[index]['height'].slice(0, -2)) * 1.0,
      border: '1.5px solid transparent',
      borderRadius: '5px',
      cursor: 'pointer',
      position: 'absolute',
      backgroundColor: currentSelectedKey === keyDefinitionsData2[index]['key'] ? '#ffffff' : '#5C5E64',
      top: parseFloat(keyDefinitionsData2[index]['top'].slice(0, -2)) * 1.0,
      left: parseFloat(keyDefinitionsData2[index]['left'].slice(0, -2)) * 1.0,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: key[keyDefinitionsData2[index]['key']]?.justifyContent2,
      alignItems: key[keyDefinitionsData2[index]['key']]?.alignItems2,
    }} onMouseDown={() => handleSquareClick2(index)}>
      <div style={{
        color: currentSelectedKey === keyDefinitionsData2[index]['key'] ? "#000" : key[keyDefinitionsData2[index]['key']]?.fontColor2,
        marginLeft: key[keyDefinitionsData2[index]['key']]?.alignItems2 === 'start' ? '2px' : '0px',
        fontSize: key[keyDefinitionsData2[index]['key']]?.fontSize2
      }}>
        {key[keyDefinitionsData2[index]['key']]?.show2.split('\n').map((line: string, index: number) => (
          <React.Fragment key={index}>
            {line}
            <br/>
          </React.Fragment>
        ))}
      </div>
    </div>
  ));

  const keyBoxes3 = Array.from({length: keyDefinitionsData3.length}, (_, index) => (
    <div className="key-border" key={index} style={{
      width: parseFloat(keyDefinitionsData3[index]['width'].slice(0, -2)) * 1.0,
      height: parseFloat(keyDefinitionsData3[index]['height'].slice(0, -2)) * 1.0,
      border: '1.5px solid transparent',
      borderRadius: '5px',
      cursor: 'pointer',
      position: 'absolute',
      backgroundColor: currentSelectedKey === keyDefinitionsData3[index]['key'] ? '#ffffff' : '#5C5E64',
      top: parseFloat(keyDefinitionsData3[index]['top'].slice(0, -2)) * 1.0,
      left: parseFloat(keyDefinitionsData3[index]['left'].slice(0, -2)) * 1.0,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: key[keyDefinitionsData3[index]['key']]?.justifyContent2,
      alignItems: key[keyDefinitionsData3[index]['key']]?.alignItems2,
    }} onMouseDown={() => handleSquareClick3(index)}>
      <div style={{
        color: currentSelectedKey === keyDefinitionsData3[index]['key'] ? "#000" : key[keyDefinitionsData3[index]['key']]?.fontColor2,
        marginLeft: key[keyDefinitionsData3[index]['key']]?.alignItems2 === 'start' ? '2px' : '0px',
        fontSize: key[keyDefinitionsData3[index]['key']]?.fontSize2
      }}>
        {key[keyDefinitionsData3[index]['key']]?.show2.split('\n').map((line: string, index: number) => (
          <React.Fragment key={index}>
            {line}
            <br/>
          </React.Fragment>
        ))}
      </div>
    </div>
  ));

  const keyBoxes4 = Array.from({length: keyDefinitionsData4.length}, (_, index) => (
    <div className="key-border" key={index} style={{
      width: parseFloat(keyDefinitionsData4[index]['width'].slice(0, -2)) * 1.0,
      height: parseFloat(keyDefinitionsData4[index]['height'].slice(0, -2)) * 1.0,
      border: '1.5px solid transparent',
      borderRadius: '5px',
      cursor: 'pointer',
      position: 'absolute',
      backgroundColor: currentSelectedKey === keyDefinitionsData4[index]['key'] ? '#ffffff' : '#5C5E64',
      top: parseFloat(keyDefinitionsData4[index]['top'].slice(0, -2)) * 1.0,
      left: parseFloat(keyDefinitionsData4[index]['left'].slice(0, -2)) * 1.0,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: key[keyDefinitionsData4[index]['key']]?.justifyContent2,
      alignItems: key[keyDefinitionsData4[index]['key']]?.alignItems2,
    }} onMouseDown={() => handleSquareClick4(index)}>
      <div style={{
        color: currentSelectedKey === keyDefinitionsData4[index]['key'] ? "#000" : key[keyDefinitionsData4[index]['key']]?.fontColor2,
        marginLeft: key[keyDefinitionsData4[index]['key']]?.alignItems2 === 'start' ? '2px' : '0px',
        fontSize: key[keyDefinitionsData4[index]['key']]?.fontSize2
      }}>
        {key[keyDefinitionsData4[index]['key']]?.show2.split('\n').map((line: string, index: number) => (
          <React.Fragment key={index}>
            {line}
            <br/>
          </React.Fragment>
        ))}
      </div>
    </div>
  ));

  const keyBoxes5 = Array.from({length: keyDefinitionsData5.length}, (_, index) => (

    <div className="key-border" key={index} style={{
      width: parseFloat(keyDefinitionsData5[index]['width'].slice(0, -2)) * 1.0,
      height: parseFloat(keyDefinitionsData5[index]['height'].slice(0, -2)) * 1.0,
      border: '1.5px solid transparent',
      borderRadius: '5px',
      cursor: 'pointer',
      position: 'absolute',
      backgroundColor: currentSelectedKey === keyDefinitionsData5[index]['key'] ? '#ffffff' : '#5C5E64',
      top: parseFloat(keyDefinitionsData5[index]['top'].slice(0, -2)) * 1.0,
      left: parseFloat(keyDefinitionsData5[index]['left'].slice(0, -2)) * 1.0,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: key[keyDefinitionsData5[index]['key']]?.justifyContent2,
      alignItems: key[keyDefinitionsData5[index]['key']]?.alignItems2,
    }} onMouseDown={() => handleSquareClick5(index)}>
      <div style={{
        color: currentSelectedKey === keyDefinitionsData5[index]['key'] ? "#000" : key[keyDefinitionsData5[index]['key']]?.fontColor2,
        marginLeft: key[keyDefinitionsData5[index]['key']]?.alignItems2 === 'start' ? '2px' : '0px',
        fontSize: key[keyDefinitionsData5[index]['key']]?.fontSize2
      }}>
        {key[keyDefinitionsData5[index]['key']]?.show2.split('\n').map((line: string, index: number) => (
          <React.Fragment key={index}>
            {line}
            <br/>
          </React.Fragment>
        ))}
      </div>
    </div>
  ));

  const keyBoxes6 = Array.from({length: keyDefinitionsData6.length}, (_, index) => (
    <div className="key-border" key={index} style={{
      width: parseFloat(keyDefinitionsData6[index]['width'].slice(0, -2)) * 1.0,
      height: parseFloat(keyDefinitionsData6[index]['height'].slice(0, -2)) * 1.0,
      border: '1.5px solid transparent',
      borderRadius: '5px',
      cursor: 'pointer',
      position: 'absolute',
      backgroundColor: currentSelectedKey === keyDefinitionsData6[index]['key'] ? '#ffffff' : '#5C5E64',
      top: parseFloat(keyDefinitionsData6[index]['top'].slice(0, -2)) * 1.0,
      left: parseFloat(keyDefinitionsData6[index]['left'].slice(0, -2)) * 1.0,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: key[keyDefinitionsData6[index]['key']]?.justifyContent2,
      alignItems: key[keyDefinitionsData6[index]['key']]?.alignItems2,
    }} onMouseDown={() => handleSquareClick6(index)}>
      <div style={{
        color: currentSelectedKey === keyDefinitionsData6[index]['key'] ? "#000" : key[keyDefinitionsData6[index]['key']]?.fontColor2,
        marginLeft: key[keyDefinitionsData6[index]['key']]?.alignItems2 === 'start' ? '2px' : '0px',
        fontSize: key[keyDefinitionsData6[index]['key']]?.fontSize2
      }}>
        {key[keyDefinitionsData6[index]['key']]?.show2.split('\n').map((line: string, index: number) => (
          <React.Fragment key={index}>
            {line}
            <br/>
          </React.Fragment>
        ))}
      </div>
    </div>
  ));
  const handleSquareClick = (index: number) => {
    setCurrentSelectedIndex(index);
    dispatch(setSelected({index: index, layer: currentLayer - 1, isClear: false}));
  };

  const handleSquareClick2 = async (index: number) => {
    if (currentSelectedIndex === -1) {
      return;
    }
    await api?.setKey(currentLayer - 1, keyDefinitionsData[currentSelectedIndex].row, keyDefinitionsData[currentSelectedIndex].col, key[keyDefinitionsData2[index]["key"]]["hex"]);
    dispatch(setCurrentSelectedKey({key: keyDefinitionsData2[index].key}));
    dispatch(setKey({
      index: currentSelectedIndex,
      layer: currentLayer - 1,
      key: parseInt(keyDefinitionsData2[index].key)
    }));
  };

  const handleSquareClick3 = async (index: number) => {
    if (currentSelectedIndex === -1) {
      return;
    }
    await api?.setKey(currentLayer - 1, keyDefinitionsData[currentSelectedIndex].row, keyDefinitionsData[currentSelectedIndex].col, key[keyDefinitionsData3[index]["key"]]["hex"]);
    dispatch(setCurrentSelectedKey({key: keyDefinitionsData3[index].key}));
    dispatch(setKey({
      index: currentSelectedIndex,
      layer: currentLayer - 1,
      key: parseInt(keyDefinitionsData3[index].key)
    }));
  };

  const handleSquareClick4 = async (index: number) => {
    if (currentSelectedIndex === -1) {
      return;
    }
    await api?.setKey(currentLayer - 1, keyDefinitionsData[currentSelectedIndex].row, keyDefinitionsData[currentSelectedIndex].col, key[keyDefinitionsData4[index]["key"]]["hex"]);
    dispatch(setCurrentSelectedKey({key: keyDefinitionsData4[index].key}));
    dispatch(setKey({
      index: currentSelectedIndex,
      layer: currentLayer - 1,
      key: parseInt(keyDefinitionsData4[index].key)
    }));
  };

  const handleSquareClick5 = async (index: number) => {
    if (currentSelectedIndex === -1) {
      return;
    }
    await api?.setKey(currentLayer - 1, keyDefinitionsData[currentSelectedIndex].row, keyDefinitionsData[currentSelectedIndex].col, key[keyDefinitionsData5[index]["key"]]["hex"]);
    dispatch(setCurrentSelectedKey({key: keyDefinitionsData5[index].key}));
    dispatch(setKey({
      index: currentSelectedIndex,
      layer: currentLayer - 1,
      key: parseInt(keyDefinitionsData5[index].key)
    }));
  };

  const handleSquareClick6 = async (index: number) => {
    if (currentSelectedIndex === -1) {
      return;
    }
    await api?.setKey(currentLayer - 1, keyDefinitionsData[currentSelectedIndex].row, keyDefinitionsData[currentSelectedIndex].col, key[keyDefinitionsData6[index]["key"]]["hex"]);
    dispatch(setCurrentSelectedKey({key: keyDefinitionsData6[index].key}));
    dispatch(setKey({
      index: currentSelectedIndex,
      layer: currentLayer - 1,
      key: parseInt(keyDefinitionsData6[index].key)
    }));
  };

  const handleIndex = (index: number) => {
    setCurrentLayer(index);
    setCurrentSelectedIndex(-1);
    dispatch(setSelected({index: -1, layer: -1, isClear: true}));
  };

  const {confirm} = Modal;

  const showConfirmReset = () => {
    confirm({
      title: t('sure_reset'),
      cancelText: t('cancel'),
      okText: t('sure'),
      icon: <ExclamationCircleFilled/>,
      content: t('tip_reset_key'),
      onOk() {
        if (currentLayer === 2) {
          keyDefinitionsDataReset2.forEach(async (key2, index) => {
            await api?.setKey(currentLayer - 1, key2.row, key2.col, key[key2["key"]]["hex"]);
            // dispatch(setCurrentSelectedKey({key: keyDefinitionsData2[index].key}));
            dispatch(setKey({
              index: index,
              layer: currentLayer - 1,
              key: parseInt(key2.key)
            }));
          })
        } else {
          keyDefinitionsDataReset.forEach(async (key2, index) => {
            await api?.setKey(currentLayer - 1, key2.row, key2.col, key[key2["key"]]["hex"]);
            // dispatch(setCurrentSelectedKey({key: keyDefinitionsData2[index].key}));
            dispatch(setKey({
              index: index,
              layer: currentLayer - 1,
              key: parseInt(key2.key)
            }));
          })
        }
        console.log('OK');
      },
      onCancel() {
        console.log('Cancuel');
      },
      centered: true
    });
  };

  const handleDownloadDefinitions = () => {
    const json = JSON.stringify(keyDefinitionsData);
    const blob = new Blob([json], {type: "application/json"});
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    const now = new Date();
    const year = now.getFullYear();
    const month = ('0' + (now.getMonth() + 1)).slice(-2);
    const day = ('0' + now.getDate()).slice(-2);
    const hours = ('0' + now.getHours()).slice(-2);
    const minutes = ('0' + now.getMinutes()).slice(-2);
    const seconds = ('0' + now.getSeconds()).slice(-2);
    const formattedTime = year + month + day + hours + minutes + seconds;
    // link.download = `rgb_${formattedTime}.json`;
    link.download = `80-4DefinitionsData.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const {t, i18n} = useTranslation();

  const inputRef = useRef<HTMLInputElement>(null);

  // Define the interface for MapItem with an optional comment property
  interface BaseMapItem {
    width: string;        // Width of the map item
    height: string;       // Height of the map item
    top: string;          // Top position of the map item
    left: string;         // Left position of the map item
    key: string;          // Unique identifier for the map item
    isSelected: boolean;  // Indicates if the item is selected
    row: number;          // Row position in the grid
    col: number;          // Column position in the grid
    boxColor: string;     // Color of the box representing the map item
  }

// Define a union type for MapItem to support both shapes
  type MapItem = BaseMapItem | (BaseMapItem & { "//": string });

// Validation function for the MapItem
  function isValidMapItem(item: any): item is MapItem {
    const hasComment = typeof item["//"] === 'string';

    return (
      typeof item.width === 'string' &&
      typeof item.height === 'string' &&
      typeof item.top === 'string' &&
      typeof item.left === 'string' &&
      typeof item.key === 'string' &&
      typeof item.isSelected === 'boolean' &&
      typeof item.row === 'number' &&
      typeof item.col === 'number' &&
      typeof item.boxColor === 'string' &&
      (hasComment || !hasComment) // It can have the comment or not
    );
  }

// Update the function to validate the parsed object
  function isValidParsedObject(obj: any): obj is MapItem[] {
    return Array.isArray(obj)  && obj.every(isValidMapItem);
  }

  const handleUploadJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const json = reader.result as string;
        const data = JSON.parse(json);
        if (isValidParsedObject(data)) {
          localStorage.setItem('customDefinitionsData', JSON.stringify(data));
          window.location.reload();
        } else {
          message.error(t('tip_upload_definitions_error'));
        }
      };
      reader.readAsText(file);
    }
  };

  const showConfirmUpload = () => {
    confirm({
      title: t('sure_upload_definitions'),
      cancelText: t('cancel'),
      okText: t('sure'),
      icon: <ExclamationCircleFilled/>,
      content: t('tip_upload_definitions'),
      onOk() {
        inputRef.current?.click();
      },
      onCancel() {
        console.log('Cancuel');
      },
      centered: true
    });
  };

  const handleClear = () => {
    localStorage.removeItem('customDefinitionsData');
    window.location.reload();
  };

  const showConfirmClear = () => {
    confirm({
      title: t('sure_clear_definitions'),
      cancelText: t('cancel'),
      okText: t('sure'),
      icon: <ExclamationCircleFilled/>,
      content: t('tip_clear_definitions'),
      onOk() {
        handleClear();
      },
      onCancel() {
        console.log('Cancuel');
      },
      centered: true
    });
  };

  return (
    <Pane>
      <Column style={{alignItems: "center", width: '100%'}}>
        <div style={{color: "#fff", marginLeft: '50px', marginTop: '0px', alignSelf: 'start'}}>
          {(selectedConnectedDevice && typeof selectedConnectedDevice !== 'string') ? selectedConnectedDevice.productName : 'Unconnected device'}
        </div>
        <Flex justify={"start"} align={"center"} style={{marginTop: '10px', marginLeft: '50px', alignSelf: 'start'}}>
          <div style={{color: "#ff501e", fontSize: '13px'}}>
            LAYER
          </div>
          <MyButton2 onClick={() => handleIndex(1)}
                     style={{borderColor: currentLayer === 1 ? '#ff501e' : 'transparent', marginLeft: '10px'}}>
            <div style={{color: currentLayer === 1 ? '#ff501e' : '#fff', fontSize: '12px'}}>
              1
            </div>
          </MyButton2>
          <MyButton2 onClick={() => handleIndex(2)}
                     style={{borderColor: currentLayer === 2 ? '#ff501e' : 'transparent', marginLeft: '5px'}}>
            <div style={{color: currentLayer === 2 ? '#ff501e' : '#fff', fontSize: '12px'}}>
              2
            </div>
          </MyButton2>
          <MyButton2 onClick={() => handleIndex(3)}
                     style={{borderColor: currentLayer === 3 ? '#ff501e' : 'transparent', marginLeft: '5px'}}>
            <div style={{color: currentLayer === 3 ? '#ff501e' : '#fff', fontSize: '12px'}}>
              3
            </div>
          </MyButton2>

          <MyButton2 onClick={() => handleIndex(4)}
                     style={{borderColor: currentLayer === 4 ? '#ff501e' : 'transparent', marginLeft: '5px'}}>
            <div style={{color: currentLayer === 4 ? '#ff501e' : '#fff', fontSize: '12px'}}>
              4
            </div>
          </MyButton2>
        </Flex>
        <div style={{alignItems: "start", display: 'flex', flexDirection: 'column'}}>
          <div style={{display: "inline-block", alignSelf: 'center'}}>
            <div style={{
              marginTop: '10px',
              width: "1250px",
              height: "450px",
              // backgroundImage: `url(${bg_keyboard})`,
              // backgroundSize: 'cover',
              // backgroundRepeat: 'no-repeat',
              // backgroundPosition: 'center', 
              position: 'relative',
            }}>
              {keyBoxes}
            </div>
          </div>
          <div className="keyboard_operate">
            <Tabs
              defaultActiveKey="1"
              style={{marginTop: '5px', color: '#fff'}}
              className="custom-tabs"
              items={[
                {
                  key: '1',
                  label: t('change_key_setting'),
                  children: (
                    <div className="keyCode" style={{ height: "400px", overflow: "auto" }}>
                      <div style={{color: "#ff501e", fontSize: '10px', marginLeft: '8px', marginTop: '20px',}}>
                        Basic
                      </div>
                      <div style={{display: "inline-block", alignSelf: 'center'}}>
                        <div style={{
                          marginTop: '5px',
                          width: "1200px",
                          height: "360px",
                          backgroundSize: 'cover',
                          backgroundRepeat: 'no-repeat',
                          backgroundPosition: 'center', position: 'relative',
                        }}>
                          {keyBoxes2}
                        </div>
                      </div>
                      <div style={{color: "#ff501e", fontSize: '10px', marginLeft: '8px', marginTop: '5px',}}>
                        Media
                      </div>
                      <div style={{display: "inline-block", alignSelf: 'center'}}>
                        <div style={{
                          marginTop: '5px',
                          width: "1200px",
                          height: "60px",
                          backgroundSize: 'cover',
                          backgroundRepeat: 'no-repeat',
                          backgroundPosition: 'center', position: 'relative',
                        }}>
                          {keyBoxes3}
                        </div>
                      </div>
                      <div style={{color: "#ff501e", fontSize: '10px', marginLeft: '8px', marginTop: '5px',}}>
                        Layer
                      </div>
                      <div style={{display: "inline-block", alignSelf: 'center'}}>
                        <div style={{
                          marginTop: '5px',
                          width: "1200px",
                          height: "60px",
                          backgroundSize: 'cover',
                          backgroundRepeat: 'no-repeat',
                          backgroundPosition: 'center', position: 'relative',
                        }}>
                          {keyBoxes5}
                        </div>
                      </div>
                      <div style={{color: "#ff501e", fontSize: '10px', marginLeft: '8px', marginTop: '8px',}}>
                        Function
                      </div>
                      <div style={{display: "inline-block", alignSelf: 'center'}}>
                        <div style={{
                          marginTop: '5px',
                          width: "1200px",
                          height: "60px",
                          backgroundSize: 'cover',
                          backgroundRepeat: 'no-repeat',
                          backgroundPosition: 'center', position: 'relative',
                        }}>
                          {keyBoxes4}
                        </div>
                      </div>
                      <div style={{color: "#ff501e", fontSize: '10px', marginLeft: '8px', marginTop: '8px',}}>
                        Macro
                      </div>
                      <div style={{display: "inline-block", alignSelf: 'center'}}>
                        <div style={{
                          marginTop: '5px',
                          width: "1200px",
                          height: "60px",
                          backgroundSize: 'cover',
                          backgroundRepeat: 'no-repeat',
                          backgroundPosition: 'center', position: 'relative',
                        }}>
                          {keyBoxes6}
                        </div>
                      </div>
                      <Row>

                        {localStorage.getItem('customDefinitionsData')||((selectedConnectedDevice && typeof selectedConnectedDevice !== 'string')&&selectedConnectedDevice.productName!=='AM Neon 80') ?
                          <MyButton
                            style={{marginTop: '50px', marginBottom: '50px', opacity: 0.5, cursor: 'not-allowed'}}>
                            <div style={{color: "#fff", fontSize: '12px'}}>
                              {t('reset')}
                            </div>
                          </MyButton>
                          :
                          <MyButton onClick={showConfirmReset} style={{marginTop: '50px', marginBottom: '50px'}}>
                            <div style={{color: "#fff", fontSize: '12px'}}>
                              {t('reset')}
                            </div>
                          </MyButton>
                        }
                        <MyButton onClick={handleDownloadDefinitions}
                                  style={{marginTop: '50px', marginBottom: '50px', marginLeft: '20px'}}>
                          <div style={{color: "#fff", fontSize: '12px'}}>
                            {t('download_definitions')}
                          </div>
                        </MyButton>
                        <MyButton onClick={showConfirmUpload}
                                  style={{marginTop: '50px', marginBottom: '50px', marginLeft: '20px'}}>
                          <div style={{color: "#fff", fontSize: '12px'}}>
                            {t('upload_definitions')}
                          </div>
                        </MyButton>
                        <input
                          type="file"
                          id="jsonFileInput"
                          accept=".json"
                          style={{display: "none"}}
                          onChange={(event) => {
                            handleUploadJson(event);
                            event.target.value = ''; // 重置文件选择，使下次选择相同文件仍然触发事件
                          }}
                          ref={inputRef}
                        />
                        <MyButton onClick={showConfirmClear} style={{marginTop: '50px', marginBottom: '50px', marginLeft: '20px'}}>
                          <div style={{color: "#fff", fontSize: '12px'}}>
                            {t('clear_definitions')}
                          </div>
                        </MyButton>
                      </Row>
                    </div>
                  )
                },
                {
                  key: '2',
                  label: t('macro_setting'),
                  children: <Macro />
                }
              ]}
            />
          </div>
        </div>
      </Column>
    </Pane>
  );
};
