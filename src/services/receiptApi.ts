import { fetchBaseQuery, createApi } from "@reduxjs/toolkit/query/react";
import { storage } from "@/src/services/storage";


export const receiptApi = createApi({
  reducerPath: "receipt",
  tagTypes: ["Receipts"],
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.EXPO_PUBLIC_BASE_URL + "/receipt",
    prepareHeaders: (headers) => {
          const token = storage.getString("accessToken");
          if (token) {
            headers.set("Authorization", `Bearer ${token}`);
          }
          return headers;
        },
    responseHandler: async (response) => {
      const data = await response.json();
      if (!response.ok) {
        throw new Error(response.statusText, {
          cause: {
            status: response.status,
            message: data.message || "Server error",
          },
        });
      }
      return data;
    },
  }),
  endpoints: (builder) => ({
    scanReceipt: builder.mutation({
      query: (formData) => ({
        url: `/scan`,
        method: "POST",
        body: formData,
      }),
    }),
  }),
});

export const { useScanReceiptMutation } = receiptApi;
