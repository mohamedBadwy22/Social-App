import { Button, Form, Input } from '@heroui/react';
import React, { useContext, useState } from 'react'
import { useForm } from 'react-hook-form';
import { MdPreview } from "react-icons/md";
import zod from 'zod'
import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';
import { AuthorizedContext } from '../../Context/AuthorizedContext/AuthorizedContext';
import toast, { Toaster } from 'react-hot-toast';

export default function UploadPhoto() {

  const {token} = useContext(AuthorizedContext);

  //constants related to photo and preview it 
  const [image, setImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const maxFileSize = 4000000;
  const fileAllowed = ["image/png", "image/jpeg", "image/jpg"]
  function handleChange (e) {
    setImage(URL.createObjectURL(e.target.files[0]));
  }

  const schema = zod.object({
    photo : zod
    .any()
    .refine((files) => files?.length > 0, {
      message: "Please upload an image.",
    })
    .refine((files) => fileAllowed.includes(files?.[0]?.type), {
      message: "Only .jpg, .jpeg and .png formats are supported.",
    })
    .refine((files) => files?.[0]?.size <= maxFileSize, {
      message: "File size must be less than 4MB.",
    }),
  })
  
  const form = useForm({
    defaultValues:{
      photo : ''
    },
    resolver:zodResolver(schema)
  })
  const {register,handleSubmit,formState,reset} = form;


  async function onSubmit (userData) {
    setIsLoading(true);
    const myData = new FormData();
    myData.append('photo',userData.photo[0]);
    await axios.put('https://route-posts.routemisr.com/users/upload-photo',
      myData
      ,{
        headers:{
          token
        }
      }
    )
    .then((response)=>{
      setIsLoading(false);
      handleReturn();
      toast.success(() => (
        <span className='text-success'>
      Uploaded
      <Button variant="ghost" color="success" className='mx-1.5' onPress={() => location.reload()}>
      Refresh 
      </Button>
       to show
      </span>
));
    })
    .catch((error)=>{
      setIsLoading(false);
      handleReturn();
      toast.error(error.response.data.message);
    })    
  }


  // function reset the input and re show the input 
  function handleReturn() {
    setImage(null);
    reset();
  }


  return (
    <>
    <Toaster/>
    <div  className="flex flex-col items-center justify-center sm:w-1/2 gap-3.5">
      <h3 className='font-extrabold text-4xl text-white text-center'><MdPreview className='inline pb-1.5'/>Preview </h3>
      <Form id='myForm' onSubmit={handleSubmit(onSubmit)} className={`w-full ${!image?'':'hidden'}`}>
        <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
        <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <svg className="w-8 h-8 mb-4 text-gray-500 " aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"/>
            </svg>
            <p className="text-center mb-2 text-sm text-gray-500"><span className="font-semibold">Click to upload</span> or drag and drop</p>
            <p className="text-center text-xs text-gray-500 mb-3.5">PNG, JPG or JPEG (MAX. 800x400px)</p>
            <Input accept="image/png, image/jpeg, image/jpg" id="dropzone-file" {...register('photo')} onChange={(e)=>handleChange(e)} type="file" className="self-center w-fit" />
        </div>
        </label>
    </Form>
    {image?
    <>
    <img src={image} className='border-2 rounded-4xl shadow-2xl w-full sm:max-w-xs' />
    <Button isDisabled={isLoading} onPress={()=>handleReturn()} className='sm:self-end w-full sm:w-fit'>Remove</Button>
    </>
    :<></>}
    <Button isLoading={isLoading} form='myForm' type='submit' color="primary" className='sm:self-end w-full sm:w-fit'>{isLoading?'Loading':'Submit'}</Button>
    {formState.errors?.photo?<span className='bg-red-400 text-center text-white p-2.5 rounded-full'>{formState.errors?.photo?.message}</span>:<></>}
    </div> 
    </>
  )
}
