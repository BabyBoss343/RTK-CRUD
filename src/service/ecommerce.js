import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
export const ecommerceApi = createApi({
    reducerPath: 'ecommerceApi',
    baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.VITE_ISHOP_BASE_URL }),
    endpoints: (builder) => ({
        // paginated product list (used by User component)
        getAllProduct: builder.query({
            query: () => `products?page=0&size=100`,
            providesTags: ["Products"],
        }),
        getSingleProductByUUID: builder.query({
            query: (uuid) => `/products/${uuid}`,
            providesTags: ["Product"]
        }),
        // create new product 
        createNewProduct: builder.mutation({
            query: ({ newProduct }) => ({
                url: `/products`,
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${import.meta.env.VITE_ISHOP_ACESSTOKEN}`,
                    'Content-Type': 'application/json',
                },
                body: newProduct
            }),
            invalidatesTags: ["Products"]
        }),
        // delete product by uuid 
        deleteProductByUUID: builder.mutation({
            query: ({ uuid }) => ({
                url: `/products/${uuid}`,
                headers: {
                    'Authorization': `Bearer ${import.meta.env.VITE_ISHOP_ACESSTOKEN}`,
                },
                method: 'DELETE',
            }),
            invalidatesTags: (result, error, arg) => [{ type: 'Products', uuid: arg.uuid }]
        }),
        // update product by uuid
        updateProductByUUID: builder.mutation({
            query: ({ uuid, updatedProduct }) => ({
                url: `/products/${uuid}`,
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${import.meta.env.VITE_ISHOP_ACESSTOKEN}`,
                    'Content-Type': 'application/json',
                },
                body: updatedProduct
            }),
            invalidatesTags: ["Products"]
        }),

    })


})
export const { useGetAllProductQuery, useGetSingleProductByUUIDQuery, useCreateNewProductMutation, useDeleteProductByUUIDMutation, useUpdateProductByUUIDMutation } = ecommerceApi;