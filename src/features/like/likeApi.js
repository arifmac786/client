import { baseApi } from "../baseApi";


export const likeApi = baseApi.injectEndpoints({
    endpoints:(builder)=>({
        toggleLike:builder.mutation({
            query:(videoId)=>({
                url:`/like/${videoId}`,
                method:"POST"
            }),
            invalidatesTags:["Like"]
        })
    })
})

export const {
    useToggleLikeMutation
} = likeApi