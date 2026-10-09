import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import { useContext, useState } from 'react'
import { AuthorizedContext } from '../../Context/AuthorizedContext/AuthorizedContext'
import Post from '../../Component/Post/Post';
import Failed from '../../Component/Failed/Failed';
import AddPost from '../../Component/AddPost/AddPost';


export default function () {

  let {token} = useContext(AuthorizedContext);

   function getUserPosts () {
    return axios.get('https://route-posts.routemisr.com/users/664bcf3e33da217c4af21f00/posts?limit=50',{
      headers:{
        token
      }
    })
  }

  
  let {data,isError,isLoading} = (useQuery({
    queryKey:['getUserPosts'],
    queryFn : getUserPosts,
  }))
  
  
  return (
    <>
    <AddPost/>
    {isLoading?<div className='h-screen flex justify-center items-center'>
      <span className="loader"></span>
    </div>:
    <div className={`container flex flex-col items-center ${data?.data?.data?.posts.length<=1?'h-screen':''}` }>
      <div className='mt-6 gap-3'>
        {data?.data?.data?.posts.map((post,index)=>{
          return <Post post={post} key={post._id} />
        })}
      </div>
    </div>
    }

    {isError?
        <Failed/>
        :<></>}

        
    </>
  )
}
