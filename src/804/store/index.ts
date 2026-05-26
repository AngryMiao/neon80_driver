import {AnyAction, configureStore, ThunkAction} from '@reduxjs/toolkit';
import rgbReducer from './rgbSlice';
import deviceReducer from './devicesSlice';
import remapReducer from './remapSlice';
import * as Sentry from '@sentry/react';

const sentryEnhancer = Sentry.createReduxEnhancer({});

export const store = configureStore({
  reducer: {
    devices: deviceReducer,
    rgb:rgbReducer,
    remap:remapReducer
  },
  enhancers: [sentryEnhancer],
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  AnyAction
>;
