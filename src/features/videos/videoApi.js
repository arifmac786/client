import { baseApi } from "../baseApi";


export const videoApi = baseApi.injectEndpoints({
    endpoints:(builder)=>({
        getAllVideos:builder.query({
            query:()=>"/videos",
            providesTags:["Video"]
        }),
        getVideoById:builder.query({
            query:(videoId)=>({
                url:`/videos/${videoId}`
            }),
             providesTags: (result, error, videoId) => [
                    { type: "Subscription", id: videoId },
                    {type:"Like"}
                ]

        }),
        incrementViews:builder.mutation({
            query:(videoId)=>({
                url:`/videos/${videoId}/views`,
                method:"POST"
            })
        })

    })
})

export const {
    useIncrementViewsMutation,
    useGetAllVideosQuery,
    useGetVideoByIdQuery
} = videoApi