import React, { useState } from 'react'
import { BiLeftArrow, BiLeftArrowAlt, BiLeftArrowCircle, BiUpload } from 'react-icons/bi';
import { useNavigate } from 'react-router-dom';
import { usePublishAVideoMutation } from '../features/videos/videoApi';
import toast from 'react-hot-toast'
import { ClipLoader } from "react-spinners";


function Upload() {
  const navigate = useNavigate()
  const [title,setTitle] = useState('')
  const [description,setDescription] = useState('')
  const [videoFile,setVideoFile] = useState(null)
  const [thumbnail,setThumbnail] = useState(null)
  const [publishAVideo , {isLoading}] = usePublishAVideoMutation()

   const handleFile = (e)=>{
       console.log(e.target.files[0])
       const file = e.target?.files[0]
       setThumbnail(file)
   }

  const handleUpload =async (e)=>{
     e.preventDefault()
    

     try {
      let formData = new FormData()
     
     formData.append("title",title)
     formData.append("description",description)
     formData.append("videoFile",videoFile)
     formData.append("thumbnail",thumbnail)
       const response = await publishAVideo(formData).unwrap() 
       console.log(response)
       toast.success(response?.message)
       navigate("/")
     } catch (error) {
        toast.error(error?.data?.message)
     }

  }
  return (
    <div className='relative'>
      <div className="flex items-center gap-2 px-3 border-b pb-3 border-slate-500">
         <BiLeftArrowAlt size={25} className='cursor-pointer' onClick={()=>navigate(-1)}/>
         <span className='text-xl'>upload</span>
      </div>
      <div className="mt-4 flex">
        <div className="">
          <label className=' ' >Upload Thumbnail</label>
           <div className="p-4 my-2 border border-slate-500 flex flex-col items-center justify-center ">
            <BiUpload size={30} className=''/>
            <input 
            type="file" 
            accept='image/*'
            className='flex hover:bg-[#60A5FA] cursor-pointer  rounded-full p-4 bg-[#3B82F6]'  
            onChange={handleFile}
            />
           </div>
          <label className='' >Upload Video</label>
           <div className="p-4 my-2 border border-slate-500 flex flex-col items-center justify-center ">
            <BiUpload size={30} className=''/>
            <input 
            type="file"
            accept="video/*"
            className='flex cursor-pointer hover:bg-[#60A5FA]  rounded-full p-4 bg-[#3B82F6]'  
            onChange={(e)=>setVideoFile(e.target.files[0])}  />
           </div>

         

        </div>
        <div className="flex-1 p-3 border border-slate-500 ml-4">
          <div className="w-full flex items-center justify-center h-full border border-slate-500 text-slate-500">we will design later</div>
        </div>
         
      </div>
      <div className="space-y-3">
         <label htmlFor="">Title</label>
           <input 
           type="text"
           className='border border-slate-500 w-full p-3' placeholder='Enter title here'
           value={title}
           onChange={(e)=>setTitle(e.target.value)}
           />
         <label htmlFor="">Description</label>
           <textarea 
            type="text"
            className='border border-slate-500 w-full p-3' placeholder='Enter title here'
            value={description}
            onChange={(e)=>setDescription(e.target.value)}
            />
        
      </div>
      <div className="border-t flex mt-4 border-slate-500 items-center justify-end p-2">
        <button 
        onClick={handleUpload}
        disabled = {isLoading}
        className={`bg-[#3B82F6] ${isLoading  ? "bg-[#94A3B8]" :null} hover:bg-[#60A5FA] p-2 rounded cursor-pointer `}>{isLoading ?"uploading..." :"upload"}</button>

      </div>

     { isLoading && <div className='w-full flex items-center justify-center min-h-full  absolute top-0'>
         <ClipLoader size={150} color='white'/>
      </div>}

    </div>
  )
}

export default Upload;