import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
const userApi = createApi({
    reducerPath: "userApi",
    baseQuery: fetchBaseQuery({ baseUrl: "https://ishop.cheat.casa/swagger-ui/index.html#/" }),
    endpoints: (builder) => ({
        getUsers: builder.query({ query: () => "user" }),
    }),
})
export const { useGetUsersQuery } = userApi;
export default userApi;