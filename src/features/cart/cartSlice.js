import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name:"cart",
    initialState: [],
    reducers: {
        addToCart: (state, action) => {
            const item = state.find(i => i.id === action.payload.id);
            if(item){
                item.qty += 1;
            }else{
                state.push({ ...action.payload, qty:1});
            }
        },
        increaseQty: (state, action)=>{
            const item = state.find(i => i.id === action.payload);
            if(item) item.qty += 1;
        },
        decreaseQty: (state, action)=>{
            const item = state.find(i => i.id === action.payload);
            if(item.qty <= 1){
                item.qty = 1;
            }else{
                item.qty -= 1;
            }
        },
        removeFromCart: (state, action)=>{
            return state.filter(item => item.id !== action.payload);
        }
    }
});

export const {addToCart, removeFromCart, increaseQty, decreaseQty} = cartSlice.actions;
export default cartSlice.reducer;