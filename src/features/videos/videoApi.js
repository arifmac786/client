import { baseApi } from "../baseApi";


export const videoApi = baseApi.injectEndpoints({
    endpoints:(builder)=>({
        getAllVideos:builder.query({
            query:()=>"/videos",
            providesTags:["Video"]
        }),

    })
})

export const {
    useGetAllVideosQuery
} = videoApi