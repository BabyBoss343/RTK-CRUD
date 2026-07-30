import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const brandService = createApi({
    reducerPath: 'brandService',
    baseQuery: fetchBaseQuery({ baseUrl: 'https://ishop.cheat.casa/api/v1/' }),
    endpoints: (builder) => ({
        getAllBrand: builder.query({
            query: () => `brands?page=0&size=100`,
        }),
    }),
})

export const { useGetAllBrandQuery } = brandService