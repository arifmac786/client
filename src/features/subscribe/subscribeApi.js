import { baseApi } from "../baseApi";


export const subscribeApi = baseApi.injectEndpoints({
    endpoints:(builder)=>({
         toggleSubscribe:builder.mutation({
            query:(channelId)=>({
                url:`/subscription/${channelId}`,
                method:"POST"
            }),
            invalidatesTags:["Channel"]
            
         }),

    })
})

export const {useToggleSubscribeMutation} = subscribeApi