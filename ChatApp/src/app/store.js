import { configureStore } from '@reduxjs/toolkit'
import  reducerthemeSlice  from './Slices/Theme/ThemeSlice'

export const store = configureStore({
  reducer: {
    theme:reducerthemeSlice
  },
})