import { createSlice } from "@reduxjs/toolkit";
const initialState = {
isDarkMode:false,
theme:'dark'

}

export const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggeltheme: (state) => {

    }

  },
})
export const {toggeltheme } = themeSlice.actions
export default themeSlice.reducer
