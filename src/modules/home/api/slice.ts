
import { createSlice } from '@reduxjs/toolkit'



const initialState = {

    data:null,
    loading:false,
    error:null
}

const homeSlice = createSlice({

    name:'home',
    initialState,
    reducers:{

        setLoading:(state)=>{
            state.loading = true;
        },
        setData:(state,action)=>{
            state.loading= false,
            state.data= action.payload,
            state.error = null
        },
        setError: (state, action)=>{
            state.loading = false,
            state.error = action.payload
        }
    }

})

export const {setData,setError,setLoading} = homeSlice.actions;
export default homeSlice.reducer;