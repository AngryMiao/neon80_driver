import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import type {RootState} from '.';
import {defaultAxialData, defaultMatrixData} from "../data";
import {TYPE_NORMAL, TYPE_PICTURE} from "../constant";

interface MatrixState {
  matrix: string[][];
  themeName: string;
  speed: number;
  brightness: number;
  matrix2: string[][];
  speed2: number;
  brightness2: number;
}


const initialState : MatrixState = {
  // matrix: [],
  matrix: defaultMatrixData.frames,
  themeName: 'hrllpo',
  speed: defaultMatrixData.speed,
  brightness: defaultMatrixData.brightness,
  // matrix2: [],
  matrix2: defaultAxialData.frames,
  speed2: defaultAxialData.speed,
  brightness2: defaultAxialData.brightness,
};

// const numRows = 1;
// const numCols = 230;

// for (let i = 0; i < numRows; i++) {
//   initialState.matrix[i] = [];
//   for (let j = 0; j < numCols; j++) {
//     initialState.matrix[i][j] = `000000`;
//   }
// }

// const numRows2 = 1;
// const numCols2 = 89;
//
// for (let i = 0; i < numRows2; i++) {
//   initialState.matrix2[i] = [];
//   for (let j = 0; j < numCols2; j++) {
//     initialState.matrix2[i][j] = `000000`;
//   }
// }

const rgbSlice = createSlice({
  name: 'rgb',
  initialState,
  reducers: {
    updateThemeName2: (state, action: PayloadAction<string>) => {
      state.themeName = action.payload;
    },
    updateMatrix: (state, action: PayloadAction<{ row: number; col: number; color: string }>) => {
      const {row, col, color} = action.payload;
      console.log(`row:${row},col:${col}`)
      state.matrix[row][col] = color;
    },
    replaceMatrix: (state, action: PayloadAction<string[][]>) => {
      state.matrix = action.payload;
    },
    // 其他 reducer
    deleteFrame: (state, action: PayloadAction<number>) => {
      const frameIndex = action.payload;
      state.matrix.splice(frameIndex, 1);
    },
    addFrame: (state, action: PayloadAction<{ matrix: string[], type: number, index: number }>) => {
      const {matrix, type,index} = action.payload;
      switch (type) {
        case TYPE_NORMAL: {
          state.matrix.splice(index+1, 0, matrix);
          break;
        }
        case TYPE_PICTURE: {
          state.matrix[index]= matrix;
          break;
        }
      }
    },
    addFrameFromCopy: (state) => {
      state.matrix.push(state.matrix[state.matrix.length - 1]);
    },
    copyPrevFrame: (state, action: PayloadAction<number>) => {
      const frameIndex = action.payload;
      state.matrix.splice(frameIndex+1, 0, state.matrix[frameIndex]);
    },
    updateSpeed: (state, action: PayloadAction<number>) => {
      state.speed = action.payload;
    },
    updateBrightness: (state, action: PayloadAction<number>) => {
      state.brightness = action.payload;
    },


    updateMatrix2: (state, action: PayloadAction<{ row: number; col: number; color: string }>) => {
      const {row, col, color} = action.payload;
      console.log(`row:${row},col:${col}`)
      state.matrix2[row][col] = color;
    },
    replaceMatrix2: (state, action: PayloadAction<string[][]>) => {
      state.matrix2 = action.payload;
    },
    // 其他 reducer
    deleteFrame2: (state, action: PayloadAction<number>) => {
      const frameIndex = action.payload;
      state.matrix2.splice(frameIndex, 1);
    },
    addFrame2: (state, action: PayloadAction<{ matrix: string[], type: number, index: number }>) => {
      const {matrix, type,index} = action.payload;
      switch (type) {
        case TYPE_NORMAL: {
          state.matrix2.splice(index+1, 0, matrix);
          break;
        }
        case TYPE_PICTURE: {
          state.matrix2[index]= matrix;
          break;
        }
      }
    },
    addFrameFromCopy2: (state) => {
      state.matrix2.push(state.matrix2[state.matrix2.length - 1]);
    },
    copyPrevFrame2: (state, action: PayloadAction<number>) => {
      const frameIndex = action.payload;
      state.matrix2.splice(frameIndex+1, 0, state.matrix2[frameIndex]);
    },
    updateSpeed2: (state, action: PayloadAction<number>) => {
      state.speed2 = action.payload;
    },
    updateBrightness2: (state, action: PayloadAction<number>) => {
      state.brightness2 = action.payload;
    },
  },
});

export const {
  updateThemeName2,
  updateMatrix,
  addFrame,
  addFrameFromCopy,
  deleteFrame,
  replaceMatrix,
  copyPrevFrame,
  updateSpeed,
  updateBrightness,

  updateMatrix2,
  addFrame2,
  addFrameFromCopy2,
  deleteFrame2,
  replaceMatrix2,
  copyPrevFrame2,
  updateSpeed2,
  updateBrightness2
} = rgbSlice.actions;

export default rgbSlice.reducer;

export const getThemeName2 = (state: RootState) => state.rgb.themeName;
export const getMatrix = (state: RootState) => state.rgb.matrix;
export const getSpeed = (state: RootState) => state.rgb.speed;
export const getBrightness = (state: RootState) => state.rgb.brightness;

export const getMatrix2 = (state: RootState) => state.rgb.matrix2;
export const getSpeed2 = (state: RootState) => state.rgb.speed2;
export const getBrightness2 = (state: RootState) => state.rgb.brightness2;