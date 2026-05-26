import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import type {RootState} from '.';
import {keyDefinitionsData} from "@/src/804/keyDefinitionsData";
import {message} from "antd";

interface MatrixState {
  map: {
    width: string;
    height: string;
    top: string;
    left: string;
    key: string;
    isSelected: boolean;
    row: number;
    col: number;
  }[][];
  currentSelectedKey: string;
}

function handleParsingError() {
  console.log("Handling parsing error. Initializing default state.");
  initialState.map = [
    [{width: '0', height: '0', top: '0', left: '0', key: '', isSelected: false, row: 0, col: 0}]
  ];
}


const initialState: MatrixState = {
  map: [],
  currentSelectedKey: ''
};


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

const handleClear = () => {
  localStorage.removeItem('customDefinitionsData');
  window.location.reload();
};

// const customDefinitionsData = localStorage.getItem('customDefinitionsData');
// if (customDefinitionsData) {
//   const parsedObject = JSON.parse(customDefinitionsData);
//   if (isValidParsedObject(parsedObject)) {
//     for (let i = 0; i < 4; i++) {
//       initialState.map[i] = parsedObject;
//     }
//   } else {
//     handleClear();
//   }

// } else {
  for (let i = 0; i < 4; i++) {
    initialState.map[i] = keyDefinitionsData;
  }
// }

const remapSlice = createSlice({
  name: 'remap',
  initialState,
  reducers: {
    setSelected: (state, action: PayloadAction<{ index: number, layer: number, isClear: boolean }>) => {
      const {index, layer, isClear} = action.payload;
      state.map.forEach((item) => {
        item.forEach((item) => {
          item.isSelected = false;
        });
      });
      if (isClear) {
        state.currentSelectedKey = '';
        return;
      }
      state.map[layer][index]['isSelected'] = true;
      state.currentSelectedKey = state.map[layer][index]['key'];
    },
    setKey: (state, action: PayloadAction<{ index: number; key: number; layer: number }>) => {
      const {index, key, layer} = action.payload;
      state.map[layer][index]['key'] = key.toString();
    },
    setCurrentSelectedKey: (state, action: PayloadAction<{ key: string }>) => {
      const {key} = action.payload;
      state.currentSelectedKey = key;
    },
  },
});

export const {
  setSelected,
  setKey,
  setCurrentSelectedKey,
} = remapSlice.actions;

export default remapSlice.reducer;

export const getMap = (state: RootState) => state.remap.map;
export const getCurrentSelectedKey = (state: RootState) => state.remap.currentSelectedKey;