import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "../services/authApi";
import authReducer from "./slices/authSlice";
import { userApi } from "../services/userApi";
import { transactionApi } from "../services/transactionApi";
import { categoryApi } from "../services/categoryApi";
import { budgetApi } from "../services/budgetApi";
import { notificationsApi } from "../services/notificationsApi";
import { receiptApi } from "../services/receiptApi";
export const store=configureStore({
    reducer:{
        [authApi.reducerPath]:authApi.reducer,
        [userApi.reducerPath]:userApi.reducer,
        [transactionApi.reducerPath]:transactionApi.reducer,
        [categoryApi.reducerPath]:categoryApi.reducer,
        [receiptApi.reducerPath]:receiptApi.reducer,
        [budgetApi.reducerPath]:budgetApi.reducer,
        [notificationsApi.reducerPath]:notificationsApi.reducer,
        auth:authReducer
    },
    middleware:(getDefaultMiddleware)=>getDefaultMiddleware().concat(authApi.middleware,userApi.middleware,transactionApi.middleware,categoryApi.middleware,receiptApi.middleware,budgetApi.middleware,notificationsApi.middleware),
})

export type RootState=ReturnType<typeof store.getState>;
export type AppDispatch=typeof store.dispatch;
