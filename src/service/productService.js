// Need to use the React-specific entry point to import createApi
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// Define a service using a base URL and expected endpoints
export const productService = createApi({
    reducerPath: 'productService',
    baseQuery: fetchBaseQuery({ baseUrl: 'https://ishop.cheat.casa/api/v1/' }),
    endpoints: (builder) => ({
        getAllProduct: builder.query({
            query: () => `products?page=0&size=12`,
        }),
    }),
})

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints
export const { useGetAllProductQuery } = productService