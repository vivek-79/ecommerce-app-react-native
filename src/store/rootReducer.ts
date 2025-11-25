import { combineReducers } from "@reduxjs/toolkit";
import homeReducer from '@modules/home/api/slice'


export const rootReducer = combineReducers({
    
    home:homeReducer
})