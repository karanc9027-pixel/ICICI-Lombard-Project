import { configureStore } from "@reduxjs/toolkit";
import groupHealthReducer from "./slices/groupHealthSlice";
import fireInsuranceReducer from './slices/fireInsuranceSlice'

export const store = configureStore( {
    reducer: {
        groupHealth: groupHealthReducer,
        fireInsurance: fireInsuranceReducer,
    }
} );
