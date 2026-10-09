import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import { useContext, useState } from 'react'
import { AuthorizedContext } from '../../Context/AuthorizedContext/AuthorizedContext'
import Post from '../../Component/Post/Post';
import Failed from '../../Component/Failed/Failed';
import AddPost from '../../Component/AddPost/AddPost';
import { Pagination } from '@heroui/react';


export default function () {

  let {token} = useContext(AuthorizedContext);
  const [page, setPage] = useState(1);

   function getAllPosts () {
    return axios.get(`https://route-posts.routemisr.com/posts?page=${page}&&limit=20`,{
      headers:{
        token
      }
    })
  }

  
  let {data,isError,isLoading} = (useQuery({
    queryKey:['getAllPosts',page],
    queryFn : getAllPosts,
    notifyOnChangeProps: 'all'
  }))
  
  
  return (
    <>
    <AddPost/>
    {isLoading?<div className='h-screen flex justify-center items-center'>
      <span className="loader"></span>
    </div>:
    <div className='container flex flex-col items-center'>
      <div className='mt-6 gap-3'>
        {data?.data?.data?.posts.map((post,index)=>{
          return <Post post={post} key={post._id} />
        })}
      </div>
      <Pagination onChange={(pageNumberSelected)=>setPage(pageNumberSelected)} className='mb-4' initialPage={page} total={data?.data?.data?.paginationInfo?.numberOfPages} />
    </div>}

    {isError?
    <Failed/>
    :<></>}
    </>
  )
}
