import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './slices/counterSlice';
import todoReducer from './slices/todoSlice';

const rootStore = configureStore({
  reducer: {
    // cast reducers to any to avoid leaking slice state type names into the exported store type
    counter: counterReducer as any,
    todo: todoReducer as any
  }
})
export type RootState = ReturnType<typeof rootStore.getState>;
export type AppDispatch = typeof rootStore.dispatch;

export default rootStore;

