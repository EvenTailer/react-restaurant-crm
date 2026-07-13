import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { setCredentials, logOut } from '../authSlice';

// Creating a standart fetch in a varible
const baseQuery = fetchBaseQuery({
    baseUrl: 'https://dummyjson.com',
    // Automatically inject the accessToken if it exists in Redux state
    prepareHeaders: (headers, { getState }) => {
        const token = getState().auth.token?.accessToken;
        if (token) {
            headers.set('authorization', `Bearer ${token}`);
        }
        return headers;

    }
});


// interceptor re-authentication
const baseQueryWithReauth = async (args, api, extraOptions) => {

    let result = await baseQuery(args, api, extraOptions);

    // If server says 401, access token dead

    if (result.error && result.error.status === 401) {
        console.log('Access token dead, attempting to refresh...');
        // Take the refresh token
        const refreshToken = api.getState().auth.token?.refreshToken;
        if (refreshToken) {
            try {
                const refreshResult = await baseQuery(
                    {
                        url: '/auth/refresh',
                        method: 'POST',
                        body: { refreshToken },
                    },
                    api,
                    extraOptions
                );
                if (refreshResult.data) {
                    console.log('Token seccessfully refreshed');

                    // Save the fresh token into Redux
                    api.dispatch(setCredentials({
                        token: {
                            accessToken: refreshResult.data.accessToken,
                            refreshToken: refreshResult.data.refreshToken,
                        }

                    }));

                    result = await baseQuery(args, api, extraOptions);

                } else {
                    api.dispatch(logOut());
                }
            } catch (error) {
                api.dispatch(logOut());

            }
        } else {
            api.dispatch(logOut())
        }

    }
    return result
}


export const apiSlice = createApi({
    reducerPath: 'api',
    baseQuery: baseQueryWithReauth,
    endpoints: (builder) => ({
        login: builder.mutation({
            query: (credentials) => ({
                url: '/auth/login',
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: credentials,
            }),
        }),
        getEmployees: builder.query({
            query: () => '/users?limit=30',
        }),
        getRecipes: builder.query({
            query: () => '/recipes?limit=30',
        }),
        getEmployeeById: builder.query({
            query: (id) => `users/${id}`
        }),
    }),
});
export const { useLoginMutation, useGetEmployeesQuery, useGetRecipesQuery, useGetEmployeeByIdQuery } = apiSlice;