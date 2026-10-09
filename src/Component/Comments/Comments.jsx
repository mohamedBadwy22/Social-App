import React, { useContext, useEffect, useState } from 'react'
import {Card, CardHeader, CardBody,  Divider, Image, Popover, PopoverTrigger, PopoverContent} from "@heroui/react";
import { AuthorizedContext } from '../../Context/AuthorizedContext/AuthorizedContext';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import anynomus from '../../assets/images.png'
import { SlOptionsVertical } from 'react-icons/sl';
import DeleteItem from '../DeleteItem/DeleteItem';
import { MdModeEditOutline } from 'react-icons/md';
import { CurrentUser } from '../../Context/CurrentUser/CurrentUser';

export default function Comments({postId,isCommentAdded,setIsCommentAdded}) {

    let {token} = useContext(AuthorizedContext);
    let {currentUserData} = useContext(CurrentUser);
    const [wait, setWait] = useState(true);


     function getAllComments () {
        setIsCommentAdded(false);
        setWait(true);
        return axios.get(`https://route-posts.routemisr.com/posts/${postId}/comments`,{
      headers:{
        token
      }
    })
    }

    let {data,isError} = (useQuery({
        queryKey:['getAllComments',isCommentAdded],
        queryFn : getAllComments,
        notifyOnChangeProps: 'all'
    }))

    if (wait === true) {
      setTimeout(() => {
        setWait(false)
        }, 1600);
    }
      
  return (
    <>
    {wait?<div className='h-screen flex justify-center items-center'>
      <span className="commentLoader"></span>
    </div>:data?.data?.data?.comments.map((comment)=>{
            return comment.content?
            <Card key={comment.id} className="max-w-[400px] overflow-visible">

            <CardHeader className="flex justify-between">
                <div className='flex gap-3'>
                  <Image
                    alt="heroui logo"
                    height={40}
                    radius="sm"
                    src={anynomus}
                    width={40}/>
                <div className="flex flex-col">
                    <p className="text-md">{comment?.commentCreator.name}</p>
                    <p className="text-small text-default-500">{comment?.createdAt.substring(0,10)}</p>
                </div>
                </div>
                {comment.commentCreator._id === currentUserData._id ? <Popover placement="right" className='mx-auto'>
      <PopoverTrigger>
        <SlOptionsVertical className="inline m-1.5 cursor-pointer"/>
      </PopoverTrigger>
      <PopoverContent>
        <div className="px-1 py-2">
          <div className="text-small font-bold m-1.5">Options</div>
          <DeleteItem id={comment.id} from={'comments'}/>
          <div className="hover:bg-warning-500 rounded-full p-1.5 cursor-pointer text-warning-500 hover:text-white flex justify-center items-center text-medium"><MdModeEditOutline className="me-1" />Update </div>
        </div>
      </PopoverContent>
                </Popover>:<></>}
            </CardHeader>

            <Divider />
            <CardBody>
                <p>{comment?.content}</p>
            </CardBody>

            </Card>:<div key={comment.id} className='hidden'></div>
        })}
      
    {isError?
    <>
    <div className='bg-red-400 text-black-300 text-center font-bold rounded-full p-1.5'>
        Something Went Wrong !
    </div>
    </>
    :<></>}
    </>
    
  )
}
