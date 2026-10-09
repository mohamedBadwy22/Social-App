import { useContext, useState } from 'react'
import {Form, Input, Button ,Checkbox, Textarea} from "@heroui/react";
import { useForm } from 'react-hook-form';
import zod from "zod";
import { zodResolver } from '@hookform/resolvers/zod';
import toast, { Toaster } from 'react-hot-toast';
import axios from 'axios';
import { AuthorizedContext } from '../../Context/AuthorizedContext/AuthorizedContext';
import { useNavigate } from 'react-router-dom';



export default function AddComment({postId,setIsCommentAdded}) {

  let {token} = useContext(AuthorizedContext);
  const [isLoading, setIsLoading] = useState(false);
  

  const schema = zod.object({
    content:zod.string(''),
    })

  const form = useForm({
    defaultValues:{
      content:"",
    },
    resolver:zodResolver(schema),
    mode:'onBlur'
  })
  let {register,handleSubmit,formState,reset} = form;
  
  async function onSubmit(UserData) {
    setIsLoading(true);
    await axios.post('https://route-posts.routemisr.com/comments',
        {
            content:UserData.content,
            post:postId
        },{
            headers:{
                token
            }
        }
    )
    .then((response)=>{
      setIsLoading(false);
      reset();
      setIsCommentAdded(true);
    })
    .catch((error)=>{
      setIsLoading(false);
      toast.error(error.response.data.message, {
        position: "bottom-right"
      })    
    })
  }

  return (
    <>
    <Toaster/>
     <Form
      className="w-full flex flex-col justify-center items-center gap-4 m-auto font-semibold"
      onSubmit={handleSubmit(onSubmit)}
    >
    
      <Textarea
        className='w-full' 
        isInvalid={Boolean(formState.errors.content)}
        errorMessage={formState?.errors?.content?.message}
        {...register("content")}
        placeholder="Add Your Comment"
        type="text"
      />


    <div className="self-end">
        {isLoading?
    <Button
      isLoading
      color="primary"
      spinner={
        <svg
          className="animate-spin h-5 w-5 text-current"
          fill="none"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            fill="currentColor"
          />
        </svg>
      }
    >
      Loading</Button> :
    <Button  color="primary" type="submit">Submit</Button>}
    </div>
    </Form>
    </>
  )
}
