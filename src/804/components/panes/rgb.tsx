import {useAppDispatch, useAppSelector} from '../../store/hooks';
import {
  addFrame,
  addFrame2,
  addFrameFromCopy,
  addFrameFromCopy2,
  copyPrevFrame,
  copyPrevFrame2,
  deleteFrame,
  deleteFrame2,
  getBrightness,
  getBrightness2,
  getMatrix,
  getMatrix2,
  getSpeed,
  getSpeed2,
  replaceMatrix,
  replaceMatrix2,
  updateBrightness,
  updateBrightness2,
  updateMatrix,
  updateMatrix2,
  updateSpeed,
  updateSpeed2
} from "../../store/rgbSlice";
import styled from "styled-components";
import {Column, Pane, Row, Square, SquareWrapper} from "@/src/804/components/widget/containers";
import React, {useEffect, useRef, useState} from "react";
import './rgb.css';
import {Button, ColorPicker, ConfigProvider, Flex, Modal, Radio, Slider, Steps} from 'antd';
import {
  defaultAxialData,
  defaultMatrixData,
  presetAxia1Data,
  presetAxia2Data,
  presetMatrix1Data,
  presetMatrix2Data
} from "../../data";
import {isNewUndo} from "../../utils/common-utils";

import ReactCrop, {centerCrop, Crop, makeAspectCrop, PixelCrop,} from "react-image-crop";
import {canvasPreview} from "./canvasPreview";
import {useDebounceEffect} from "./useDebounceEffect";

import "react-image-crop/dist/ReactCrop.css";
import {TYPE_NORMAL, TYPE_PICTURE} from "../../constant";
import axialBg from "@/src/804/assets/axial_bg.png";
import {
  DownloadOutlined,
  ExclamationCircleFilled,
  LeftOutlined, MinusOutlined, PlusOutlined,
  RightOutlined,
  UploadOutlined
} from "@ant-design/icons";
import {MyButton, MyButton2} from "@/src/804/components/widget/button";
import Sketch from "@uiw/react-color-sketch";
import {getSelectedConnectedDevice, getSelectedKeyboardAPI} from "@/src/804/store/devicesSlice";
import {useTranslation} from "react-i18next";
import { applyLightEffectPayload } from '@/src/804/light-library/apply';
import { pushLightEffectToDevice } from '@/src/804/light-library/device-push';
import { consumePendingLightLibraryEditorApply } from '@/src/804/light-library/editor-bridge';
import { parseLightEffectPayload } from '@/src/804/light-library/payload';

const RGB_AXIAL_BOX_WIDTH = 38;
const RGB_AXIAL_BOX_HEIGHT = 38;
const RGB_AXIAL_DOT_SIZE = 11;
const RGB_AXIAL_BG_WIDTH = 1025;
const RGB_AXIAL_BG_HEIGHT = 512;
const RGB_AXIAL_BG_SOURCE_WIDTH = 1555;
const RGB_AXIAL_BG_SOURCE_HEIGHT = 777;
const RGB_AXIAL_BOX_OFFSET_X = 24;
const RGB_AXIAL_BOX_OFFSET_Y = 18;
const RGB_AXIAL_DOT_OFFSET = (RGB_AXIAL_BOX_WIDTH - RGB_AXIAL_DOT_SIZE) / 2;
const RGB_AXIAL_SCALE_X = RGB_AXIAL_BG_WIDTH / RGB_AXIAL_BG_SOURCE_WIDTH;
const RGB_AXIAL_SCALE_Y = RGB_AXIAL_BG_HEIGHT / RGB_AXIAL_BG_SOURCE_HEIGHT;
const RGB_AXIAL_CENTERS: ReadonlyArray<readonly [number, number]> = [
  [103, 262], [200, 262], [278, 262], [356, 262], [434, 262], [531, 262], [609, 262],
  [687, 262], [765, 262], [862, 262], [940, 262], [1018, 262], [1096, 262], [1193, 262],
  [1291, 262], [1369, 262], [1447, 262],
  [103, 361], [181, 361], [259, 361], [337, 361], [415, 361], [493, 361], [571, 361],
  [649, 361], [726, 361], [804, 361], [882, 361], [960, 361], [1038, 361], [1155, 361],
  [1291, 361], [1369, 361], [1447, 361],
  [122, 439], [219, 439], [297, 439], [375, 439], [453, 439], [531, 439], [609, 439],
  [687, 439], [765, 439], [843, 439], [921, 439], [999, 439], [1077, 439], [1174, 439],
  [1291, 439], [1369, 439], [1447, 439],
  [131, 517], [239, 517], [317, 517], [395, 517], [473, 517], [551, 517], [629, 517],
  [707, 517], [785, 517], [863, 517], [941, 517], [1019, 517], [1145, 517],
  [151, 595], [278, 595], [356, 595], [434, 595], [512, 595], [590, 595], [668, 595],
  [746, 595], [823, 595], [901, 595], [979, 595], [1125, 595], [1369, 595],
  [122, 673], [219, 673], [317, 673], [434, 673], [648, 673], [902, 673], [979, 673],
  [1076, 673], [1173, 673], [1291, 673], [1369, 673], [1447, 673],
];
function centerAspectCrop(
  mediaWidth: number,
  mediaHeight: number,
  aspect: number,
) {
  return centerCrop(
    makeAspectCrop(
      {
        unit: "%",
        width: 90,
      },
      aspect,
      mediaWidth,
      mediaHeight,
    ),
    mediaWidth,
    mediaHeight,
  );
}

type FrameData = {
  frame_RGB: string[];
  frame_index: number;
};

type Frames = {
  frame_data: FrameData[];
  frame_num: number;
  valid: number;
};

type InputData = {
  // valid: boolean;
  // page_index: number;
  lightness: number;
  speed_ms: number;
  // color: {
  //     default: boolean;
  //     back_rgb: string;
  //     rgb: string;
  // };
  // word_page: {
  //     valid: boolean;
  //     word_len: number;
  //     unicode: string[];
  // };
  frames: Frames;
};

type OutputData = {
  speed: number;
  brightness: number;
  frames: string[][];
};

type Undo = {
  type: number;
  row: number;
  col: number;
  color: string;
}

const convertAndSaveFile = (data: InputData) => {
  const {frames} = data;
  const numCols = 40; // 假设每行有40颗灯

  const outputData: OutputData = {
    speed: data.speed_ms,
    brightness: data.lightness,
    frames: frames.frame_data.map((frame) => {
      const rowColors = frame.frame_RGB.map((color) => color.replace('#', ''));

      let paddedFrame: string[] = [];

      for (let rowIndex = 0; rowIndex < rowColors.length / numCols; rowIndex++) {
        const startIdx = rowIndex * numCols;
        const endIdx = startIdx + numCols;
        const row = [...Array(3).fill('000000'), ...rowColors.slice(startIdx, endIdx), ...Array(3).fill('000000')] as string [];
        paddedFrame = paddedFrame.concat(row)
      }
      return paddedFrame;
    }),
    // frames: data.frames.frame_data.map((frame) => {
    //     const rowColors = frame.frame_RGB.map((color) => color.replace('#', ''));
    //     const rowColorsWithoutIndex84 = rowColors.filter((_, index) => index !== 84);
    //     return rowColorsWithoutIndex84;
    // }),
  };

  const jsonContent = JSON.stringify(outputData, null, 2);
  const blob = new Blob([jsonContent], {type: 'application/json'});
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  const now = new Date();
  const year = now.getFullYear();
  const month = ('0' + (now.getMonth() + 1)).slice(-2);
  const day = ('0' + now.getDate()).slice(-2);
  const hours = ('0' + now.getHours()).slice(-2);
  const minutes = ('0' + now.getMinutes()).slice(-2);
  const seconds = ('0' + now.getSeconds()).slice(-2);
  const formattedTime = year + month + day + hours + minutes + seconds;
  link.download = `converted_data_${formattedTime}.json`;
  link.click();
};
const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement> | React.MouseEvent<HTMLElement, MouseEvent>) => {
  const file = (event.target as HTMLInputElement).files?.[0];

  if (file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      const fileContent = e.target?.result as string;

      try {
        const inputData = JSON.parse(fileContent) as InputData;
        convertAndSaveFile(inputData);
      } catch (error) {
        console.error('Error parsing JSON file:', error);
      }
    };

    reader.readAsText(file);
  }
};

let isFirstLoad = true;
let isFirstLoad2 = true;
let isGIF = true;
let isChangeColor = false;

const MATRIX_LIGHT = 1;
const AXIS_LIGHT = 2;
const undoData: Undo[][] = [];

export const RGBSettings = () => {
  const dispatch = useAppDispatch();
  const matrixs = useAppSelector(getMatrix);
  const brightness = useAppSelector(getBrightness);
  const speed = useAppSelector(getSpeed);
  const api = useAppSelector(getSelectedKeyboardAPI);
  const selectedConnectedDevice = useAppSelector(getSelectedConnectedDevice);
  const numRows = 5;
  const numCols = 46;
  const virtualData: string[][] = [];

  for (let i = 0; i < numRows; i++) {
    const row: string[] = [];
    for (let j = 0; j < numCols; j++) {
      row.push('000000'); // Use a default color or any other value for placeholders
    }
    virtualData.push(row);
  }


  const matrixs2 = useAppSelector(getMatrix2);
  const brightness2 = useAppSelector(getBrightness2);
  const speed2 = useAppSelector(getSpeed2);
  const virtualData2: string[] = [];
  const num = 89;

  for (let i = 0; i < num; i++) {
    virtualData2.push('000000'); // Use a default color or any other value for placeholders
  }

  const [isMouseDown, setIsMouseDown] = useState(false);
  const [newColor, setNewColor] = useState('#FF0000'); // 初始颜色为粉色
  const [currentFrame, setCurrentFrame] = useState(1);
  const [currentIndex, setCurrentIndex] = useState(1);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [previousFrame, setPreviousFrame] = useState(1); // 记住原来的帧序
  const [progress, setProgress] = useState(0); // 发送矩阵灯进度
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isModalVisible2, setIsModalVisible2] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const inputRef3 = useRef<HTMLInputElement>(null);
  const handleBrightnessChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newBrightness = parseInt(event.target.value);
    dispatch(updateBrightness(newBrightness));
  };
  const handleSpeedChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newSpeed = parseInt(event.target.value);
    dispatch(updateSpeed(newSpeed));
  };
  const handleUploadJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const json = reader.result as string;
        const payload = parseLightEffectPayload(json);
        setCurrentFrame(1);//todo 依然报错Cannot read properties of undefined (reading '0')，难道要延迟replaceMatrix调用？
        setCurrentFrame2(1);//todo 依然报错Cannot read properties of undefined (reading '0')，难道要延迟replaceMatrix调用？
        applyLightEffectPayload(dispatch, payload);
      };
      reader.readAsText(file);
    }
  };

  function saveFirstImage(imageData: any) {
    // 创建一个隐藏的<a>元素
    const link = document.createElement('a');
    link.href = imageData;
    link.download = 'first_image.jpg'; // 下载的文件名

    // 模拟点击下载
    link.click();

    // 在控制台打印使用成功的消息
    console.log('第一张图片保存成功！');
  }

  function getRGB(canvas: any): string[] {
    const {width, height} = canvas;
    const context = canvas.getContext("2d");
    //imageData.data:数组的长度等于图像数据的宽度乘以高度乘以 4。每个像素占据数组中的四个连续位置，依次表示红、绿、蓝和透明度分量的值
    const imageData = context.getImageData(0, 0, width, height);
    const numRows = 5;
    const numCols = 46;
    const RGB: string[] = [];
    for (let i = 0; i < numRows; i++) {
      for (let j = 0; j < numCols; j++) {
        let index = (i * numCols + j) * 4;
        let r = imageData.data[index].toString(16);
        let g = imageData.data[index + 1].toString(16);
        let b = imageData.data[index + 2].toString(16);
        r = (r.length === 1 ? "0" : "") + r;
        g = (g.length === 1 ? "0" : "") + g;
        b = (b.length === 1 ? "0" : "") + b;
        RGB.push(r + g + b)
      }
    }
    return RGB;
  }

  const handleUploadPicture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      const fileName = file && file.name;
      const fileExtension = fileName && fileName.split('.').pop();
      if (fileExtension === 'gif') {
        isGIF = true;
        // @ts-ignore，该方法已经在index.html通过script标签引入
        gifFrames({
          url: URL.createObjectURL(file),
          frames: "all",
          outputType: "canvas",
        })
          .then((frameData: any) => {
            if (frameData) {
              clearMatrix();
              clearMatrix2();
            }
            const canvas = document.createElement("canvas");
            const context = canvas.getContext("2d");
            canvas.width = 46;
            canvas.height = 5;
            const width = frameData[0].getImage().width;
            const height = (width * canvas.height) / canvas.width;
            const sy = (frameData[0].getImage().height - height) / 2;
            frameData.map((item: any, index: number) => {
              if(index>=255){
                return;
              }
              context?.drawImage(
                item.getImage(),
                0,
                sy,
                width,
                height,
                0,
                0,
                canvas.width,
                canvas.height
              );
              let matrixArray = getRGB(canvas);
              dispatch(addFrame({matrix: matrixArray, type: TYPE_PICTURE, index: index}));

              //处理轴灯数据，把5*46压缩成6*17，并把侧边缺失的灯对应的像素去掉
              //先把一维数组转换为矩阵二维数组
              const numRows = 5;
              const numCols = 46;
              const originalImage: string[][] = [];

              for (let i = 0; i < numRows; i++) {
                const row: string[] = [];
                for (let j = 0; j < numCols; j++) {
                  row.push(matrixArray[i * numCols + j]);
                }
                originalImage.push(row);
              }
              // 原始图片的尺寸
              const originalHeight = originalImage.length;
              const originalWidth = originalImage[0].length;

              // 目标图片的尺寸
              const targetHeight = 6;
              const targetWidth = 17;

              // 计算每个像素在原始图片中的宽度和高度比例
              const widthRatio = originalWidth / targetWidth;
              const heightRatio = originalHeight / targetHeight;

              // 创建目标图片的一维数组
              const targetImage: string[] = [];

              // 遍历目标图片的每个像素位置
              for (let y = 0; y < targetHeight; y++) {
                for (let x = 0; x < targetWidth; x++) {
                  // 计算原始图片中对应像素位置
                  const originalX = Math.floor(x * widthRatio);
                  const originalY = Math.floor(y * heightRatio);
                  // 获取原始图片对应位置的像素值
                  const pixel = originalImage[originalY][originalX];
                  // 去掉侧边缺失的灯对应的像素
                  if (!(y === 3 && x > 12) && !(y === 4 && (x === 12 || x === 13 || x === 14 || x === 16)) && !(y === 5 && (x === 4 || x === 5 || x === 7 || x === 8 || x === 9))) {
                    // 将像素值添加到目标图片的对应位置
                    targetImage.push(pixel);
                  }
                }
              }
              dispatch(addFrame2({matrix: targetImage, type: TYPE_PICTURE, index: index}));
              // 只保存第一张图像
              // if (isFirstLoad2) {
              //     isFirstLoad2 = false;
              //     const firstImageData = canvas.toDataURL(); // 将canvas中的图像转换为DataURL
              //     saveFirstImage(firstImageData); // 调用保存图片的函数，并传递第一张图像的DataURL
              // }
            });
            inputRef3.current && (inputRef3.current.value = '');
          });
      } else {
        isGIF = false;
        onSelectFile(e);
        openModal2();
      }
    }
  };

  const handlePreset = (type: number) => {
    if (type === 1) {
      //预设1
      if (presetMatrix1Data.speed) {
        dispatch(updateSpeed(presetMatrix1Data.speed));
      }
      if (presetMatrix1Data.brightness) {
        dispatch(updateBrightness(presetMatrix1Data.brightness));
      }
      if (presetMatrix1Data.frames) {
        setCurrentFrame(1);//todo 依然报错Cannot read properties of undefined (reading '0')，难道要延迟replaceMatrix调用？
        dispatch(replaceMatrix(presetMatrix1Data.frames));
      }
      if (presetAxia1Data.speed) {
        dispatch(updateSpeed2(presetAxia1Data.speed));
      }
      if (presetAxia1Data.brightness) {
        dispatch(updateBrightness2(presetAxia1Data.brightness));
      }
      if (presetAxia1Data.frames) {
        setCurrentFrame2(1);//todo 依然报错Cannot read properties of undefined (reading '0')，难道要延迟replaceMatrix调用？
        dispatch(replaceMatrix2(presetAxia1Data.frames));
      }
    } else if (type === 2) {
      //预设2
      if (presetMatrix2Data.speed) {
        dispatch(updateSpeed(presetMatrix2Data.speed));
      }
      if (presetMatrix2Data.brightness) {
        dispatch(updateBrightness(presetMatrix2Data.brightness));
      }
      if (presetMatrix2Data.frames) {
        setCurrentFrame(1);//todo 依然报错Cannot read properties of undefined (reading '0')，难道要延迟replaceMatrix调用？
        dispatch(replaceMatrix(presetMatrix2Data.frames));
      }
      if (presetAxia2Data.speed) {
        dispatch(updateSpeed2(presetAxia2Data.speed));
      }
      if (presetAxia2Data.brightness) {
        dispatch(updateBrightness2(presetAxia2Data.brightness));
      }
      if (presetAxia2Data.frames) {
        setCurrentFrame2(1);//todo 依然报错Cannot read properties of undefined (reading '0')，难道要延迟replaceMatrix调用？
        dispatch(replaceMatrix2(presetAxia2Data.frames));
      }
    } else if (type === 0) {
      //默认
      if (defaultMatrixData.speed) {
        dispatch(updateSpeed(defaultMatrixData.speed));
      }
      if (defaultMatrixData.brightness) {
        dispatch(updateBrightness(defaultMatrixData.brightness));
      }
      if (defaultMatrixData.frames) {
        setCurrentFrame(1);//todo 依然报错Cannot read properties of undefined (reading '0')，难道要延迟replaceMatrix调用？
        dispatch(replaceMatrix(defaultMatrixData.frames));
      }
      if (defaultAxialData.speed) {
        dispatch(updateSpeed2(defaultAxialData.speed));
      }
      if (defaultAxialData.brightness) {
        dispatch(updateBrightness2(defaultAxialData.brightness));
      }
      if (defaultAxialData.frames) {
        setCurrentFrame2(1);//todo 依然报错Cannot read properties of undefined (reading '0')，难道要延迟replaceMatrix调用？
        dispatch(replaceMatrix2(defaultAxialData.frames));
      }
    } else if (type === 99) {
      //清空
      clearMatrix();
      clearMatrix2();
    }

  };

  function clearMatrix() {
    dispatch(updateSpeed(90));
    dispatch(updateBrightness(255));

    let matrix: string[][] = [];

    const numRows = 1;
    const numCols = 230;
    for (let i = 0; i < numRows; i++) {
      matrix[i] = [];
      for (let j = 0; j < numCols; j++) {
        matrix[i][j] = `000000`;
      }
    }
    setCurrentFrame(1);//todo 依然报错Cannot read properties of undefined (reading '0')，难道要延迟replaceMatrix调用？
    dispatch(replaceMatrix(matrix));
  }

  function clearMatrix2() {
    dispatch(updateSpeed2(90));
    dispatch(updateBrightness2(255));

    let matrix2: string[][] = [];
    const numRows2 = 1;
    const numCols2 = 89;

    for (let i = 0; i < numRows2; i++) {
      matrix2[i] = [];
      for (let j = 0; j < numCols2; j++) {
        matrix2[i][j] = `000000`;
      }
    }
    setCurrentFrame2(1);//todo 依然报错Cannot read properties of undefined (reading '0')，难道要延迟replaceMatrix调用？
    dispatch(replaceMatrix2(matrix2));
  }

  const handleSaveJson = () => {
    const json = JSON.stringify({
      speed,
      brightness,
      frames: matrixs,
      frames_axial: matrixs2,
    });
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
    link.download = `AM-80-4.json`;
    link.click();
    URL.revokeObjectURL(url);
  };
  const handlePlay = () => {
    if (isPlaying) {
      setCurrentFrame(previousFrame); // 停止播放后回到原来的帧序
    } else {
      setPreviousFrame(currentFrame); // 记住当前帧序
      setCurrentFrame(1); // 每次播放都从第一帧开始
    }
    setIsPlaying((prevIsPlaying) => !prevIsPlaying);
  };
  const handlePush = async (type: number) => {
    if (!api || !selectedConnectedDevice) {
      console.log('api:'+api);
      console.log('selectedConnectedDevice:'+selectedConnectedDevice)
      return;
    }

    await pushLightEffectToDevice({
      api,
      payload: {
        speed,
        brightness,
        frames: matrixs,
        frames_axial: matrixs2,
      },
      startChannel: type,
      onProgress: updateProgress,
      onChannelStart: (stepIndex) => {
        setCurrentStep(stepIndex);
        setProgress(0);
      },
    });

    closeModal();
    applySuccess();
  };

  const applySuccess = () => {
    Modal.success({
      content: t('apply_success'),
      centered:true
    });
  };

  const { confirm } = Modal;

  const showConfirmApply = () => {
    confirm({
      title: t('sure_apply'),
      cancelText:t('cancel'),
      okText:t('sure'),
      content: t('tip_apply'),
      icon: <ExclamationCircleFilled />,
      onOk() {
        handleApply();
        console.log('OK');
      },
      onCancel() {
        console.log('Cancel');
      },
      centered:true
    });
  };

  const showConfirmReset = () => {
    confirm({
      title: t('sure_reset'),
      cancelText:t('cancel'),
      okText:t('sure'),
      icon: <ExclamationCircleFilled />,
      content:t('tip_delete'),
      onOk() {
        handleIndex(99);
        console.log('OK');
      },
      onCancel() {
        console.log('Cancuel');
      },
      centered:true
    });
  };

  const showConfirmClear = () => {
    confirm({
      title: t('sure_clear'),
      cancelText:t('cancel'),
      okText:t('sure'),
      icon: <ExclamationCircleFilled />,
      content: t('tip_clear'),
      onOk() {
        clearNonFixedColors();
        console.log('OK');
      },
      onCancel() {
        console.log('Cancuel');
      },
      centered:true
    });
  };

  const handleOptionSelect = (option: number) => {
    setIsModalVisible(false);
    handlePush(option);
  };

  const handleApply = () => {
    openModal();
    setCurrentStep(0);
    console.log('setCurrentStep:'+currentStep);
    setProgress(0);
    handlePush(currentIndex);
  };

  const openModal = () => {
    setIsModalVisible(true);
  };

  const closeModal = () => {
    setIsModalVisible(false);
  };

  const openModal2 = () => {
    setIsModalVisible2(true);
  };

  const closeModal2 = () => {
    setIsModalVisible2(false);
  };

  const handleUndo = () => {
    //todo 1.删除帧、添加帧、清除的撤销、 2.拓展到轴底灯
    const lastData = undoData.pop(); // 获取并移除最后一条数据
    if (lastData) {
      lastData.reverse().forEach((item) => {
        const {type, row, col, color} = item;
        if (type === MATRIX_LIGHT) {//表示矩阵灯
          dispatch(updateMatrix({row: row, col: col, color: color.toLowerCase()}));
        } else if (type === AXIS_LIGHT) {//表示轴底灯
          dispatch(updateMatrix2({row: row, col: col, color: color.toLowerCase()}));
        }
      });
    }
  };

  // 更新进度
  function updateProgress(progress: number) {
    console.log(`Progress: ${progress}%`);//todo 处理进度UI
    setProgress(progress);
  }

  const handleSquareClick = (index: number) => {
    const newUndo = isNewUndo();
    if (matrixs[currentFrame - 1][index] === newColor.replace('#', '')) {
      return;
    }
    const undo: Undo = {
      type: MATRIX_LIGHT,
      row: currentFrame - 1,
      col: index,
      color: matrixs[currentFrame - 1][index]
    };
    if (newUndo) {
      undoData.push([undo]);
    } else {
      undoData[undoData.length - 1].push(undo);
    }
    dispatch(updateMatrix({row: currentFrame - 1, col: index, color: newColor.replace('#', '').toLowerCase()}));
    if(isChangeColor){
      isChangeColor=false;
      console.log(newColor);
      updateColors(newColor);
    }
  };

  const handleSquareEnter = (index: number) => {
    if (isMouseDown) {
      handleSquareClick(index);
    }
  };

  const handlePrevFrame = () => {
    if (currentFrame === 1) {
      return;
    }
    setCurrentFrame((prevFrame) => Math.max(prevFrame - 1, 1));
  };

  const handleNextFrame = () => {
    if (currentFrame === matrixs.length) {
      return;
    }
    setCurrentFrame((prevFrame) => Math.min(prevFrame + 1, matrixs.length + 1));
  };

  const handleDeleteFrame = () => {
    if (matrixs.length > 1) {
      dispatch(deleteFrame(currentFrame - 1));
      setCurrentFrame((prevFrame) => Math.max(prevFrame - 1, 1));
    }
  };

  const handleAddFrame = () => {
    dispatch(addFrame({matrix: Array(matrixs[0].length).fill('000000'), type: TYPE_NORMAL, index: currentFrame - 1}));
  };

  const handleCopyFrame = () => {
    dispatch(addFrameFromCopy());
  };

  const handleFrameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFrame = parseInt(e.target.value, 10);
    e.target.value = newFrame.toString();
    if (!isNaN(newFrame)) {
      setCurrentFrame(Math.max(1, Math.min(newFrame, matrixs.length)));
    } else {
      setCurrentFrame(1);
    }
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentFrame((prevFrame) => (prevFrame % matrixs.length) + 1);
      }, speed);
    }

    return () => {
      clearInterval(interval);
    };
  }, [isPlaying, matrixs.length, speed]);


  const [currentFrame2, setCurrentFrame2] = useState(1);
  const [isPlaying2, setIsPlaying2] = useState(false);
  const [previousFrame2, setPreviousFrame2] = useState(1); // 记住原来的帧序
  const inputRef2 = useRef<HTMLInputElement>(null);
  const handleBrightnessChange2 = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newBrightness = parseInt(event.target.value);
    dispatch(updateBrightness2(newBrightness));
  };
  const handleSpeedChange2 = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newSpeed = parseInt(event.target.value);
    dispatch(updateSpeed2(newSpeed));
  };
  const handleUploadJson2 = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const json = reader.result as string;
        const data = JSON.parse(json);
        if (data.speed) {
          dispatch(updateSpeed2(data.speed));
        }
        if (data.brightness) {
          dispatch(updateBrightness2(data.brightness));
        }
        if (data.frames) {
          setCurrentFrame2(1);//todo 依然报错Cannot read properties of undefined (reading '0')，难道要延迟replaceMatrix调用？
          dispatch(replaceMatrix2(data.frames));
        }
      };
      reader.readAsText(file);
    }
  };
  const handleSaveJson2 = () => {
    const json = JSON.stringify({
      speed: speed2,
      brightness: brightness2,
      frames: matrixs2,
    });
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
    link.download = `rgb_axial_${formattedTime}.json`;
    link.click();

    URL.revokeObjectURL(url);
  };
  const handlePlay2 = () => {
    if (isPlaying2) {
      setCurrentFrame2(previousFrame2); // 停止播放后回到原来的帧序
    } else {
      setPreviousFrame2(currentFrame2); // 记住当前帧序
      setCurrentFrame2(1); // 每次播放都从第一帧开始
    }
    setIsPlaying2((prevIsPlaying) => !prevIsPlaying);
  };
  const handleSquareClick2 = (index: number) => {
    const newUndo = isNewUndo();
    if (matrixs2[currentFrame2 - 1][index] === newColor.replace('#', '')) {
      return;
    }
    const undo: Undo = {
      type: AXIS_LIGHT,
      row: currentFrame2 - 1,
      col: index,
      color: matrixs2[currentFrame2 - 1][index]
    };
    if (newUndo) {
      undoData.push([undo]);
    } else {
      undoData[undoData.length - 1].push(undo);
    }
    dispatch(updateMatrix2({row: currentFrame2 - 1, col: index, color: newColor.replace('#', '').toLowerCase()}));
    if(isChangeColor){
      isChangeColor=false;
      console.log(newColor)
      updateColors(newColor);
    }
  };

  const handleSquareEnter2 = (index: number) => {
    if (isMouseDown) {
      handleSquareClick2(index);
    }
  };

  const handlePrevFrame2 = () => {
    if (currentFrame2 === 1) {
      return;
    }
    setCurrentFrame2((prevFrame) => Math.max(prevFrame - 1, 1));
  };

  const handleNextFrame2 = () => {
    if (currentFrame2 === matrixs2.length) {
      return;
    }
    setCurrentFrame2((prevFrame) => Math.min(prevFrame + 1, matrixs2.length + 1));
  };

  const handleDeleteFrame2 = () => {
    if (matrixs2.length > 1) {
      dispatch(deleteFrame2(currentFrame2 - 1));
      setCurrentFrame2((prevFrame) => Math.max(prevFrame - 1, 1));
    }
  };

  const handleAddFrame2 = () => {
    dispatch(addFrame2({matrix: Array(matrixs[0].length).fill('000000'), type: TYPE_NORMAL, index: currentFrame - 1}));
  };

  const handleCopyFrame2 = () => {
    dispatch(addFrameFromCopy2());
  };

  const copyPrevFrames = () => {
    if (matrixs.length>=255) {
      return;
    }
    dispatch(copyPrevFrame(currentFrame - 1));
    dispatch(copyPrevFrame2(currentFrame - 1));
    //为什么不直接调用handleNextFrames？因为会失败，具体原因不懂
    // handleNextFrames();
    setCurrentFrame((prevFrame) => Math.min(prevFrame + 1, matrixs.length + 1));
    setCurrentFrame2((prevFrame) => Math.min(prevFrame + 1, matrixs2.length + 1));
  };

  const handleFrameChange2 = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFrame = parseInt(e.target.value, 10);
    e.target.value = newFrame.toString();
    if (!isNaN(newFrame)) {
      setCurrentFrame2(Math.max(1, Math.min(newFrame, matrixs2.length)));
    } else {
      setCurrentFrame2(1);
    }
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isPlaying2) {
      interval = setInterval(() => {
        setCurrentFrame2((prevFrame) => (prevFrame % matrixs2.length) + 1);
      }, speed2); // 每500毫秒切换到下一帧
    }

    return () => {
      clearInterval(interval);
    };
  }, [isPlaying2, matrixs2.length, speed2]);

  // useEffect(() => {
  //     if(!isFirstLoad){
  //         return;
  //     }
  //     isFirstLoad = false;
  //     handlePlays();
  // }, []);

  // 添加useEffect来处理页面切换后数据恢复
  useEffect(() => {
    const pendingEditorApply = consumePendingLightLibraryEditorApply();
    if (pendingEditorApply) {
      defaultMatrixData.speed = pendingEditorApply.payload.speed;
      defaultMatrixData.brightness = pendingEditorApply.payload.brightness;
      defaultMatrixData.frames = pendingEditorApply.payload.frames.map((frame) => [...frame]);
      defaultAxialData.speed = pendingEditorApply.payload.speed;
      defaultAxialData.brightness = pendingEditorApply.payload.brightness;
      defaultAxialData.frames = pendingEditorApply.payload.frames_axial.map((frame) => [...frame]);

      setCurrentIndex(1);
      setPreviousFrame(pendingEditorApply.initialFrame);
      setPreviousFrame2(pendingEditorApply.initialFrame);
      setCurrentFrame(pendingEditorApply.initialFrame);
      setCurrentFrame2(pendingEditorApply.initialFrame);
      setIsPlaying(pendingEditorApply.shouldAutoPlay);
      setIsPlaying2(pendingEditorApply.shouldAutoPlay);
      applyLightEffectPayload(dispatch, pendingEditorApply.payload);
      return;
    }

    // 当组件挂载或currentIndex变化时，从对应的预设数据中恢复数据
    if (currentIndex === 1) {
      // 默认数据
      if (defaultMatrixData.speed) {
        dispatch(updateSpeed(defaultMatrixData.speed));
      }
      if (defaultMatrixData.brightness) {
        dispatch(updateBrightness(defaultMatrixData.brightness));
      }
      if (defaultMatrixData.frames && defaultMatrixData.frames.length > 0) {
        setCurrentFrame(1);
        dispatch(replaceMatrix(defaultMatrixData.frames));
      }
      if (defaultAxialData.speed) {
        dispatch(updateSpeed2(defaultAxialData.speed));
      }
      if (defaultAxialData.brightness) {
        dispatch(updateBrightness2(defaultAxialData.brightness));
      }
      if (defaultAxialData.frames && defaultAxialData.frames.length > 0) {
        setCurrentFrame2(1);
        dispatch(replaceMatrix2(defaultAxialData.frames));
      }
    } else if (currentIndex === 2) {
      // 预设1数据
      if (presetMatrix1Data.speed) {
        dispatch(updateSpeed(presetMatrix1Data.speed));
      }
      if (presetMatrix1Data.brightness) {
        dispatch(updateBrightness(presetMatrix1Data.brightness));
      }
      if (presetMatrix1Data.frames && presetMatrix1Data.frames.length > 0) {
        setCurrentFrame(1);
        dispatch(replaceMatrix(presetMatrix1Data.frames));
      }
      if (presetAxia1Data.speed) {
        dispatch(updateSpeed2(presetAxia1Data.speed));
      }
      if (presetAxia1Data.brightness) {
        dispatch(updateBrightness2(presetAxia1Data.brightness));
      }
      if (presetAxia1Data.frames && presetAxia1Data.frames.length > 0) {
        setCurrentFrame2(1);
        dispatch(replaceMatrix2(presetAxia1Data.frames));
      }
    } else if (currentIndex === 3) {
      // 预设2数据
      if (presetMatrix2Data.speed) {
        dispatch(updateSpeed(presetMatrix2Data.speed));
      }
      if (presetMatrix2Data.brightness) {
        dispatch(updateBrightness(presetMatrix2Data.brightness));
      }
      if (presetMatrix2Data.frames && presetMatrix2Data.frames.length > 0) {
        setCurrentFrame(1);
        dispatch(replaceMatrix(presetMatrix2Data.frames));
      }
      if (presetAxia2Data.speed) {
        dispatch(updateSpeed2(presetAxia2Data.speed));
      }
      if (presetAxia2Data.brightness) {
        dispatch(updateBrightness2(presetAxia2Data.brightness));
      }
      if (presetAxia2Data.frames && presetAxia2Data.frames.length > 0) {
        setCurrentFrame2(1);
        dispatch(replaceMatrix2(presetAxia2Data.frames));
      }
    }
  }, []); // 只在组件挂载时执行一次，恢复当前选中的预设数据

  const handlePrevFrames = () => {
    handlePrevFrame();
    handlePrevFrame2();
  };
  const handleNextFrames = () => {
    handleNextFrame();
    handleNextFrame2();
  };

  const setCurrentFrames = (index: number) => {
    setCurrentFrame(index);
    setCurrentFrame2(index);
  };

  const handleDeleteFrames = () => {
    handleDeleteFrame();
    handleDeleteFrame2();
  };

  const handleAddFrames = () => {
    if(matrixs.length>=255){
      return;
    }
    handleAddFrame();
    handleAddFrame2();
    //为什么不直接调用handleNextFrames？因为会失败，具体原因不懂
    // handleNextFrames();
    setCurrentFrame((prevFrame) => Math.min(prevFrame + 1, matrixs.length + 1));
    setCurrentFrame2((prevFrame) => Math.min(prevFrame + 1, matrixs2.length + 1));
  };

  // const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));


  const handleCopyFrames = () => {
    handleCopyFrame();
    handleCopyFrame2();
    // await delay(100); // 等待 100 毫秒
    // // 在延迟后执行的代码
    // console.log('延迟执行的代码');
    handleNextFrames();
  };

  const handlePlays = () => {
    handlePlay();
    handlePlay2();
  };

  const handleIndex = (index: number) => {
    console.log("index",index)
    console.log("currentIndex",currentIndex)
    if(currentIndex===1){
      defaultMatrixData.frames = matrixs;
      defaultMatrixData.speed = speed;
      defaultMatrixData.brightness = brightness;
      defaultAxialData.frames = matrixs2;
      defaultAxialData.speed = speed2;
      defaultAxialData.brightness = brightness2;
    }else if(currentIndex===2){
      presetMatrix1Data.frames = matrixs;
      presetMatrix1Data.speed = speed;
      presetMatrix1Data.brightness = brightness;
      presetAxia1Data.frames = matrixs2;
      presetAxia1Data.speed = speed2;
      presetAxia1Data.brightness = brightness2;
    }else if(currentIndex===3){
      presetMatrix2Data.frames = matrixs;
      presetMatrix2Data.speed = speed;
      presetMatrix2Data.brightness = brightness;
      presetAxia2Data.frames = matrixs2;
      presetAxia2Data.speed = speed2;
      presetAxia2Data.brightness = brightness2;
    }
    if (index === 2) {
      //预设1
      if (presetMatrix1Data.speed) {
        dispatch(updateSpeed(presetMatrix1Data.speed));
      }
      if (presetMatrix1Data.brightness) {
        dispatch(updateBrightness(presetMatrix1Data.brightness));
      }
      if (presetMatrix1Data.frames) {
        setCurrentFrame(1);//todo 依然报错Cannot read properties of undefined (reading '0')，难道要延迟replaceMatrix调用？
        dispatch(replaceMatrix(presetMatrix1Data.frames));
      }
      if (presetAxia1Data.speed) {
        dispatch(updateSpeed2(presetAxia1Data.speed));
      }
      if (presetAxia1Data.brightness) {
        dispatch(updateBrightness2(presetAxia1Data.brightness));
      }
      if (presetAxia1Data.frames) {
        setCurrentFrame2(1);//todo 依然报错Cannot read properties of undefined (reading '0')，难道要延迟replaceMatrix调用？
        dispatch(replaceMatrix2(presetAxia1Data.frames));
      }
    } else if (index === 3) {
      //预设2
      if (presetMatrix2Data.speed) {
        dispatch(updateSpeed(presetMatrix2Data.speed));
      }
      if (presetMatrix2Data.brightness) {
        dispatch(updateBrightness(presetMatrix2Data.brightness));
      }
      if (presetMatrix2Data.frames) {
        setCurrentFrame(1);//todo 依然报错Cannot read properties of undefined (reading '0')，难道要延迟replaceMatrix调用？
        dispatch(replaceMatrix(presetMatrix2Data.frames));
      }
      if (presetAxia2Data.speed) {
        dispatch(updateSpeed2(presetAxia2Data.speed));
      }
      if (presetAxia2Data.brightness) {
        dispatch(updateBrightness2(presetAxia2Data.brightness));
      }
      if (presetAxia2Data.frames) {
        setCurrentFrame2(1);//todo 依然报错Cannot read properties of undefined (reading '0')，难道要延迟replaceMatrix调用？
        dispatch(replaceMatrix2(presetAxia2Data.frames));
      }
    } else if (index === 1) {
      //默认
      if (defaultMatrixData.speed) {
        dispatch(updateSpeed(defaultMatrixData.speed));
      }
      if (defaultMatrixData.brightness) {
        dispatch(updateBrightness(defaultMatrixData.brightness));
      }
      if (defaultMatrixData.frames) {
        setCurrentFrame(1);//todo 依然报错Cannot read properties of undefined (reading '0')，难道要延迟replaceMatrix调用？
        dispatch(replaceMatrix(defaultMatrixData.frames));
      }
      if (defaultAxialData.speed) {
        dispatch(updateSpeed2(defaultAxialData.speed));
      }
      if (defaultAxialData.brightness) {
        dispatch(updateBrightness2(defaultAxialData.brightness));
      }
      if (defaultAxialData.frames) {
        setCurrentFrame2(1);//todo 依然报错Cannot read properties of undefined (reading '0')，难道要延迟replaceMatrix调用？
        dispatch(replaceMatrix2(defaultAxialData.frames));
      }
    } else if (index === 99) {
      //清空
      clearMatrix();
      clearMatrix2();
    }
    if(index>3){
      return;
    }
    setCurrentIndex(index);
  };

  const [imgSrc, setImgSrc] = useState("");
  const previewCanvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [crop, setCrop] = useState<Crop>();
  const [completedCrop, setCompletedCrop] = useState<PixelCrop>();
  const [scale, setScale] = useState(1);
  const [rotate, setRotate] = useState(0);
  const [aspect, setAspect] = useState<number | undefined>(46 / 5);

  function onSelectFile(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files && e.target.files.length > 0) {
      setCrop(undefined); // Makes crop preview update between images.
      const reader = new FileReader();
      reader.addEventListener("load", () =>
        setImgSrc(reader.result?.toString() || ""),
      );
      reader.readAsDataURL(e.target.files[0]);
    }
  }

  const handleClearFile = () => {
    isGIF = true;
    inputRef3.current && (inputRef3.current.value = '');
    setImgSrc('');
    closeModal2();
  };

  const handleSure = () => {
    const previewCanvas = previewCanvasRef.current;
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    canvas.width = 46;
    canvas.height = 5;
    const width = previewCanvas?.width;
    const height = (width! * canvas.height) / canvas.width;
    const sy = (previewCanvas!.height - height) / 2;
    context?.drawImage(
      previewCanvas!,
      0,
      sy,
      width!,
      height,
      0,
      0,
      canvas.width,
      canvas.height
    );
    let matrixArray = getRGB(canvas);
    dispatch(addFrame({matrix: matrixArray, type: TYPE_PICTURE, index: currentFrame - 1}));
    //处理轴灯数据，把5*46压缩成6*17，并把侧边缺失的灯对应的像素去掉
    //先把一维数组转换为矩阵二维数组
    const numRows = 5;
    const numCols = 46;
    const originalImage: string[][] = [];

    for (let i = 0; i < numRows; i++) {
      const row: string[] = [];
      for (let j = 0; j < numCols; j++) {
        row.push(matrixArray[i * numCols + j]);
      }
      originalImage.push(row);
    }
    // 原始图片的尺寸
    const originalHeight = originalImage.length;
    const originalWidth = originalImage[0].length;

    // 目标图片的尺寸
    const targetHeight = 6;
    const targetWidth = 17;

    // 计算每个像素在原始图片中的宽度和高度比例
    const widthRatio = originalWidth / targetWidth;
    const heightRatio = originalHeight / targetHeight;

    // 创建目标图片的一维数组
    const targetImage: string[] = [];

    // 遍历目标图片的每个像素位置
    for (let y = 0; y < targetHeight; y++) {
      for (let x = 0; x < targetWidth; x++) {
        // 计算原始图片中对应像素位置
        const originalX = Math.floor(x * widthRatio);
        const originalY = Math.floor(y * heightRatio);
        // 获取原始图片对应位置的像素值
        const pixel = originalImage[originalY][originalX];
        // 去掉侧边缺失的灯对应的像素
        if (!(y === 3 && x > 12) && !(y === 4 && (x === 12 || x === 13 || x === 14 || x === 16)) && !(y === 5 && (x === 4 || x === 5 || x === 7 || x === 8 || x === 9))) {
          // 将像素值添加到目标图片的对应位置
          targetImage.push(pixel);
        }
      }
    }
    dispatch(addFrame2({matrix: targetImage, type: TYPE_PICTURE, index: currentFrame - 1}));
    closeModal2();
  };

  const handleImageRecognition = () => {
    if (isGIF) {
      inputRef3.current?.click();
    } else {
      openModal2();
    }
  };

  function onImageLoad(e: React.SyntheticEvent<HTMLImageElement>) {
    if (aspect) {
      const {width, height} = e.currentTarget;
      setCrop(centerAspectCrop(width, height, aspect));
    }
  }

  useDebounceEffect(
    async () => {
      if (
        completedCrop?.width &&
        completedCrop?.height &&
        imgRef.current &&
        previewCanvasRef.current
      ) {
        // We use canvasPreview as it's much faster than imgPreview.
        canvasPreview(
          imgRef.current,
          previewCanvasRef.current,
          completedCrop,
          scale,
          rotate,
        );
      }
    },
    100,
    [completedCrop, scale, rotate],
  );

  const onChange = (value: number) => {
    if (isNaN(value)) {
      return;
    }
    setCurrentFrames(value);
  };

  const [colors, setColors] = useState<string[]>([]);

  useEffect(() => {
    const storedColors = localStorage.getItem('colors');
    if (storedColors) {
      setColors(JSON.parse(storedColors));
    } else {
      setColors([
        '#FF0000',
        '#00FF00',
        '#0000FF',
        '#FFFF00',
        '#FF00FF',
        '#00FFFF',
        '#FFA500',
        '#FFFFFF',
        '#000000',
      ]);
    }
  }, []);

  const updateColors = (newColor: string) => {
    let updatedColors = [...colors];

    // 检查新颜色是否已存在于数组中
    if (!updatedColors.includes(newColor)) {
      const maxColors = 36;
      const fixedColorsCount = 9; // 固定颜色的数量

      // 计算非固定颜色的数量
      const nonFixedColorsCount = updatedColors.length - fixedColorsCount;

      // 如果已经达到最大数量，只挤掉非固定颜色
      if (updatedColors.length >= maxColors) {
        let temp1 = updatedColors.slice(0,fixedColorsCount);//获取前部分
        let temp2 = updatedColors.slice(fixedColorsCount+1,36);//获取后部分
        updatedColors = [...temp1,...temp2];
      }

      // 添加新颜色到数组末尾
      updatedColors.push(newColor);

      // 更新状态和LocalStorage中的数据
      setColors(updatedColors);
      localStorage.setItem('colors', JSON.stringify(updatedColors));
    }
  };


  const clearNonFixedColors = () => {
    const fixedColors = colors.slice(0, 9); // 获取前9个固定颜色
    setColors(fixedColors);
    localStorage.setItem('colors', JSON.stringify(fixedColors));
  };

  const { t, i18n } = useTranslation();

  return (
    <Pane onMouseDown={() => setIsMouseDown(true)} onMouseUp={() => setIsMouseDown(false)}>
      <Row>
        <Column style={{alignItems: "start"}}>
          <div style={{color: "#fff", marginLeft: '7px'}}>
            {(selectedConnectedDevice && typeof selectedConnectedDevice !== 'string')?selectedConnectedDevice.productName:'Unconnected device'}
          </div>
          <Flex justify={"start"} align={"center"} style={{marginTop: '10px'}}>
            <div style={{color: "#ff501e", fontSize:'13px', marginLeft: '7px'}}>
              LIGHT
            </div>
            <MyButton2 onClick={() => handleIndex(1)}
                       style={{borderColor: currentIndex === 1 ? '#ff501e' : 'transparent',marginLeft:'10px'}}>
              <div style={{color: currentIndex === 1 ? '#ff501e' : '#fff', fontSize: '12px'}}>
                1
              </div>
            </MyButton2>
            <MyButton2 onClick={() => handleIndex(2)}
                       style={{borderColor: currentIndex === 2 ? '#ff501e' : 'transparent',marginLeft:'5px'}}>
              <div style={{color: currentIndex === 2 ? '#ff501e' : '#fff', fontSize: '12px'}}>
                2
              </div>
            </MyButton2>
            <MyButton2 onClick={() => handleIndex(3)}
                       style={{borderColor: currentIndex === 3 ? '#ff501e' : 'transparent',marginLeft:'5px'}}>
              <div style={{color: currentIndex === 3 ? '#ff501e' : '#fff', fontSize: '12px'}}>
                3
              </div>
            </MyButton2>
          </Flex>
          <div className="axial" style={{display: "inline-block"}}>
            <div style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              marginTop: '20px',
              // width: "668px",
              // height: "334px",
              width: "1025px",
              height: "512px",
              backgroundImage: `url(${axialBg.src})`,
              backgroundSize: 'cover',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
              position: 'relative',
              pointerEvents: isPlaying2 ? "none" : "auto",
            }}>
              <div className="matrix" style={{
                display: "inline-block",
                // width: "100vh",
                // height: "120px",
                // backgroundColor: '#1a1b1b',
                // backgroundColor: '#2c2c2c',
                padding: '8px',
                // borderRadius: '8px',
                // marginLeft: '1.05vh',
                marginTop:'17px',
                marginRight:'4px'
              }}>
                {virtualData.map((row, rowIndex) => (
                  <div className="row" key={rowIndex} style={{
                    display: "flex", 
                    pointerEvents: isPlaying ? "none" : "auto",
                    }}>
                    {row.map((col, colIndex) => (
                      <div className="col" key={colIndex} style={{display: "flex"}}>
                        <SquareWrapper
                          onMouseDown={() => handleSquareClick(rowIndex * numCols + colIndex)}
                          onMouseEnter={() => handleSquareEnter(rowIndex * numCols + colIndex)}>
                          <Square
                            color={`#${matrixs[currentFrame - 1][rowIndex * numCols + colIndex]}`}/>
                        </SquareWrapper>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              {virtualData2.map((row, index) => {
                const [sourceCenterX, sourceCenterY] = RGB_AXIAL_CENTERS[index] ?? RGB_AXIAL_CENTERS[0];
                const centerX = sourceCenterX * RGB_AXIAL_SCALE_X;
                const centerY = sourceCenterY * RGB_AXIAL_SCALE_Y;
                const left = centerX - RGB_AXIAL_BOX_OFFSET_X;
                const top = centerY - RGB_AXIAL_BOX_OFFSET_Y;

                return (
                  <div className="my-div" key={index} style={{
                    width: `${RGB_AXIAL_BOX_WIDTH}px`,
                    height: `${RGB_AXIAL_BOX_HEIGHT}px`,
                    border: '1px solid transparent',
                    cursor: 'pointer',
                    position: 'absolute',
                    top: `${top}px`,
                    left: `${left}px`,
                  }} onMouseDown={() => handleSquareClick2(index)}
                       onMouseEnter={() => handleSquareEnter2(index)}>
                    <div style={{
                      width: `${RGB_AXIAL_DOT_SIZE}px`,
                      height: `${RGB_AXIAL_DOT_SIZE}px`,
                      cursor: 'pointer',
                      position: 'absolute',
                      top: `${RGB_AXIAL_DOT_OFFSET}px`,
                      left: `${RGB_AXIAL_DOT_OFFSET}px`,
                      backgroundColor: '#' + matrixs2[currentFrame2 - 1][index],
                      borderRadius: '1000px',
                      boxShadow: '#' + matrixs2[currentFrame2 - 1][index] + ' 0px 0px 19px 10px',
                    }}/>
                  </div>
                );
              })}
            </div>
          </div>
          <Flex justify={"center"} align={"center"} style={{alignSelf: 'center', marginTop: '20px'}}>
            <Flex justify={"center"} align={"center"} onClick={handleDeleteFrames} style={{
              width: '20px',
              height: '20px',
              background: 'linear-gradient(to right, #4A38F3, #8343FF)',
              borderRadius: '1000px',
              cursor: 'pointer',
              opacity: matrixs.length<=1 ? 0.5 : 1,
              marginRight:'10px'
            }}>
              <MinusOutlined style={{fontSize: '12px', color: '#fff'}}/>
            </Flex>
            <Flex justify={"center"} align={"center"} onClick={handlePrevFrames} style={{
              width: '20px',
              height: '20px',
              background: 'linear-gradient(to right, #4A38F3, #8343FF)',
              borderRadius: '1000px',
              cursor: 'pointer',
              opacity: currentFrame === 1 ? 0.5 : 1,
            }}>
              <LeftOutlined style={{fontSize: '12px', color: '#fff'}}/>
            </Flex>
            <div style={{fontSize: '12px', color: '#fff', marginLeft: '23px', marginRight: '8px'}}>01</div>
            <ConfigProvider
              theme={{
                components: {
                  Slider: {
                    handleColor: '#985DFF',
                    handleActiveColor: '#985DFF',
                    railBg: '#211739',
                    railHoverBg: '#211739',
                    trackBg: '#4A38F3',
                    trackHoverBg: '#4A38F3',
                    // dotActiveBorderColor:'#985DFF',//todo 不生效？
                    // dotBorderColor:'#985DFF',
                    // dotSize:50

                  },
                },
              }}
            >
              <Slider onChange={onChange}
                      value={currentFrame}
                      defaultValue={30}
                      min={1} max={matrixs.length}
                      // tooltipVisible={true}已废弃
                      tooltip={{ open: true }}
                      // tooltipPlacement={"top"}
                      style={{width: "300px"}}/>
            </ConfigProvider>
            <div style={{fontSize: '12px', color: '#fff', marginRight: '23px', marginLeft: '8px'}}>{matrixs.length}</div>
            <Flex justify={"center"} align={"center"} onClick={handleNextFrames} style={{
              width: '20px',
              height: '20px',
              background: 'linear-gradient(to right, #4A38F3, #8343FF)',
              borderRadius: '1000px',
              cursor: 'pointer',
              opacity: currentFrame === matrixs.length ? 0.5 : 1,
            }}>
              <RightOutlined style={{fontSize: '12px', color: '#fff'}}/>
            </Flex>
            <Flex justify={"center"} align={"center"} onClick={handleAddFrames} style={{
              width: '20px',
              height: '20px',
              background: 'linear-gradient(to right, #4A38F3, #8343FF)',
              borderRadius: '1000px',
              cursor: 'pointer',
              opacity: matrixs.length>=255 ? 0.5 : 1,
              marginLeft:'10px'
            }}>
              <PlusOutlined style={{fontSize: '12px', color: '#fff'}}/>
            </Flex>
          </Flex>
          <Flex justify={"space-between"} align={"center"}
                style={{alignSelf: 'center', marginTop: '10px', width: '530px'}}>
            <MyButton onClick={showConfirmReset}>
              <div style={{color: "#fff", fontSize: '12px'}}>
                {t('reset')}
              </div>
            </MyButton>
            <MyButton onClick={handlePlays}>
              <div style={{color: "#fff", fontSize: '12px'}}>
                {(isPlaying || isPlaying2) ? t("stop") : t("preview")}
              </div>
            </MyButton>
            <MyButton onClick={copyPrevFrames}>
              <div style={{color: matrixs.length>=255?'#a1a1a1':"#fff", fontSize: '12px'}}>
                {t('copy_frame')}
              </div>
            </MyButton>
            <input
              type="file"
              id="jsonFileInput"
              accept="image/*"
              style={{ display: "none" }}
              onChange={(event) => {
                handleUploadPicture(event);
              }}
              ref={inputRef3}
            />
            <MyButton onClick={handleImageRecognition}>
              <div style={{color: "#fff", fontSize: '12px'}}>
                {t("image_converter")}
              </div>
            </MyButton>
            <Modal
              title="Crop picture"
              maskClosable={false}
              open={isModalVisible2}
              onCancel={closeModal2}
              footer={null} width={'400px'}>
              <div className="App2">
                {!!imgSrc && (
                  <ReactCrop
                    crop={crop}
                    onChange={(_, percentCrop) => setCrop(percentCrop)}
                    onComplete={(c) => setCompletedCrop(c)}
                    aspect={aspect}
                    // minWidth={400}
                    minHeight={5}
                    // circularCrop
                  >
                    <img
                      ref={imgRef}
                      alt="Crop me"
                      src={imgSrc}
                      style={{transform: `scale(${scale}) rotate(${rotate}deg)`}}
                      onLoad={onImageLoad}
                    />
                  </ReactCrop>
                )}
                {!!completedCrop && (
                  <>
                    <div>
                      <canvas
                        ref={previewCanvasRef}
                        style={{
                          border: "1px solid black",
                          objectFit: "contain",
                          width: completedCrop.width,
                          height: completedCrop.height,
                        }}
                      />
                    </div>
                    <div>
                      <button onClick={handleSure}>Confirm</button>
                      <button onClick={handleClearFile} style={{marginLeft:'20px'}}>Cancel</button>
                    </div>
                  </>
                )}
              </div>
            </Modal>
            <MyButton onClick={showConfirmApply}>
              <div style={{color: "#fff", fontSize: '12px'}}>
                {t('apply')}
              </div>
            </MyButton>
          </Flex>
          <Modal
            title={t('updating_configuration')}
            open={isModalVisible}
            onCancel={closeModal}
            centered={true}  // 将弹窗居中显示
            maskClosable={false}  // 设置为 false，点击遮罩层时不会关闭弹窗
            footer={null} width={'610px'}>
            <Steps
              current={currentStep}
              items={[
                {
                  title: t('axle_lights'),
                  description: currentStep===0?`${progress}%`:'',
                },
                {
                  title: t('screen_lights'),
                  description: currentStep===1?`${progress}%`:'',
                },
                {
                  title: t('side_screen_lights'),
                  description: currentStep===2?`${progress}%`:'',
                },
              ]}
            />
          </Modal>
        </Column>
        <Column style={{marginLeft:'40px',alignItems: "start",justifyContent:'start'}}>
          <Flex justify={"space-around"} align={"start"}
                style={{alignSelf: 'center', marginTop: '10px', width: '244px'}}>
            <input
              type="file"
              id="jsonFileInput"
              accept=".json"
              style={{ display: "none" }}
              onChange={(event) => {
                handleUploadJson(event);
                event.target.value = ''; // 重置文件选择，使下次选择相同文件仍然触发事件
              }}
              ref={inputRef}
            />
            <MyButton onClick={() => inputRef.current?.click()}>
              <UploadOutlined style={{fontSize: '12px', color: '#fff'}}/>
              <div style={{color: "#fff", fontSize: '12px',marginLeft:'10px'}}>
                {t('upload')}
              </div>
            </MyButton>
            <MyButton onClick={handleSaveJson}>
              <DownloadOutlined style={{fontSize: '12px', color: '#fff'}}/>
              <div style={{color: "#fff", fontSize: '12px',marginLeft:'5px'}}>
                {t('download')}
              </div>
            </MyButton>
          </Flex>
          <Sketch
            style={{ marginTop: '20px',width:'244px',height:'350px'}}
            color={newColor}
            disableAlpha={false}
            presetColors={colors}
            onChange={(color) => {
              isChangeColor = true;
              setNewColor(color.hex);
            }}
          />
          <MyButton onClick={showConfirmClear} style={{width:'40px',height:'20px',alignSelf: 'center',marginTop:'10px'}}>
            <div style={{color: "#fff", fontSize: '10px'}}>
              {t('clear')}
            </div>
          </MyButton>
        </Column>
      </Row>
    </Pane>
  );
};
