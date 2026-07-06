import {createApi,fetchBaseQuery} from '@reduxjs/toolkit/query/react';
export const apiSlice = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({baseUrl: 'https://dummyjson.com'}),
    endpoints: (builder) =>({
        login: builder.mutation({
            query:(credentials) => ({
                url: '/auth/login',
                method:'POST',
                headers: {'Content-Type':'application/json'},
                body: credentials,
            }),
        }),
        getEmployees:builder.query({
            query:()=>'/users?limit=30',
        }),
        getRecipes: builder.query({
            query:()=>'/recipes?limit=30',
        }),
        getEmployeeById:builder.query({
            query:(id)=>`users/${id}`
        }),
        getRecipes:builder.query({
            query:()=>'/recipes'
        })
    }),
});
export const {useLoginMutation,useGetEmployeesQuery,useGetRecipesQuery,useGetEmployeeByIdQuery} = apiSlice;