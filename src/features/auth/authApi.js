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
        }),
        getChannelProfile:builder.query({
            query:(username)=>({
                url:`/users/c/${username}`,
                method:"GET"
            }),
            providesTags:["Channel"]
        })
    })
})

export const {
    useSignupMutation,
    useLoginMutation,
    useGetCurrentUserQuery,
    useLogoutMutation,
    useGetChannelProfileQuery
  } = authApi

