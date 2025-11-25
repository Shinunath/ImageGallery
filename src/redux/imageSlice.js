import { createSlice } from "@reduxjs/toolkit";

const imageSlice = createSlice({
    name: "images",
    initialState: {
        list: []
    },

    reducers: {
        addImage: (state, action) => {
            state.list.push(action.payload);
        },

        deleteImage: (state, action) => {
            state.list = state.list.filter(img => img.id !== action.payload);
        },

        updateImage: (state, action) => {
            const { id, updatedData } = action.payload;

            state.list = state.list.map(img =>
                img.id === id ? { ...img, ...updatedData } : img
            );
        },
    }
});

export const { addImage, deleteImage, updateImage } = imageSlice.actions;
export default imageSlice.reducer;
