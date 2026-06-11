import { baseApi } from "../baseApi";

export const authApi = baseApi.injectEndpoints({
    endpoints:(builder)=>({
        signup:builder.mutation({
            query:(data)=>({
                url:"/users/signup",
                method:"POST",
                body:data
            }),
         }),
        login:builder.mutation({
            query:(data)=>({
                url:"/users/login",
                method:"POST",
                body:data
            }),
            invalidatesTags:["Auth"]
        }),
        getCurrentUser:builder.query({
            query:()=>"/users/current-user",
            providesTags:["Auth"],
            keepUnusedDataFor: 300,
            refetchOnFocus: true,
            refetchOnReconnect: true,
        }),
        logout:builder.mutation({
            query:()=>({
                url:"/users/logout",
                method:"PATCH"
            })
        })
    })
})

export const {
    useSignupMutation,
    useLoginMutation,
    useGetCurrentUserQuery,
    useLogoutMutation
  } = authApi

console.log(authApi.endpoints)