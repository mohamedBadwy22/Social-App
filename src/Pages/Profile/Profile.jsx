import { Button, Divider, Input } from "@heroui/react";
import AddPost from "../../Component/AddPost/AddPost";
import { FaCalendar } from "react-icons/fa";
import { FaMale } from "react-icons/fa";
import { FaFemale } from "react-icons/fa";
import { Link, Outlet } from "react-router-dom";
import { PiCameraPlusFill } from "react-icons/pi";
import { useContext, useState } from "react";
import { IoMdRemoveCircle } from "react-icons/io";
import { CurrentUser } from "../../Context/CurrentUser/CurrentUser";
import { useQuery } from "@tanstack/react-query";
import Post from "../../Component/Post/Post";
import { AuthorizedContext } from "../../Context/AuthorizedContext/AuthorizedContext";
import axios from "axios";

export const MailIcon = (props) => {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      focusable="false"
      height="1em"
      role="presentation"
      viewBox="0 0 24 24"
      width="1em"
      {...props}
    >
      <path
        d="M17 3.5H7C4 3.5 2 5 2 8.5V15.5C2 19 4 20.5 7 20.5H17C20 20.5 22 19 22 15.5V8.5C22 5 20 3.5 17 3.5ZM17.47 9.59L14.34 12.09C13.68 12.62 12.84 12.88 12 12.88C11.16 12.88 10.31 12.62 9.66 12.09L6.53 9.59C6.21 9.33 6.16 8.85 6.41 8.53C6.67 8.21 7.14 8.15 7.46 8.41L10.59 10.91C11.35 11.52 12.64 11.52 13.4 10.91L16.53 8.41C16.85 8.15 17.33 8.2 17.58 8.53C17.84 8.85 17.79 9.33 17.47 9.59Z"
        fill="currentColor"
      />
    </svg>
  );
};

export default function Profile(props) {

  const [showOutlet, setShowOutlet] = useState(false)
  const {currentUserData} = useContext(CurrentUser);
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
    queryFn : getUserPosts
  }))


  return (
    <div className="container min-h-screen gap-5 flex sm:flex-row flex-col sm:justify-center">
      <div className="w-full sm:w-1/2 md:w-1/3 bg-white">
        <div className="flex flex-col items-center sticky inset-0 md:pt-10 py-8">
          <div className="relative">
            <img src={currentUserData?.photo} alt={currentUserData?.name} className="size-44 rounded-full" />
          {showOutlet?
          <Button onPress={()=>setShowOutlet(false)} isIconOnly aria-label="Change Photo" color="danger" variant="light" className="absolute right-0 bottom-0 rounded-full">
            <IoMdRemoveCircle  className="text-2xl" />
          </Button>
          :<Button onPress={()=>setShowOutlet(true)} as={Link} to='uploadPhoto' isIconOnly aria-label="Change Photo" color="primary" variant="light" className="absolute right-0 bottom-0 rounded-full">
            <PiCameraPlusFill className="text-2xl" />
          </Button>}
          </div>
          <h2 className="lg:text-4xl text-2xl font-medium mt-2.5">{currentUserData?.name}</h2>
          <section>
            <div className="max-w-screen-xl px-4 py-8 mx-auto text-center lg:px-6">
              <dl className="flex justify-between items-center max-w-screen-md gap-8 mx-auto text-gray-900">
                <div className="flex flex-col items-center justify-center">
                  <dt className="mb-2 text-2xl md:text-3xl font-semibold">
                    2.5k
                  </dt>
                  <dd className="font-light text-gray-800">
                    Friends
                  </dd>
                </div>
                <div className="flex flex-col items-center justify-center">
                  <dt className="mb-2 text-2xl md:text-3xl font-semibold">
                    4.2k
                  </dt>
                  <dd className="font-light text-gray-800">
                    Followers
                  </dd>
                </div>
              </dl>
            </div>
          </section>
          <div className="w-full px-9 flex flex-col gap-2.5 text-xl font-bold">
            <Input
          disabled
          label="Email"
          labelPlacement="outside"
          placeholder={currentUserData?.email}
          startContent={
            <MailIcon className="text-xl text-default-400 pointer-events-none shrink-0" />
          }
        />
        <Divider/>
        <Input
          disabled
          label="Date Of Birth"
          labelPlacement="outside"
          placeholder={currentUserData?.dateOfBirth}
          startContent={
            <FaCalendar className="text-xl text-default-400 pointer-events-none shrink-0" />
          }
        />
        <Divider/>
        <p className="text-medium font-bold">
          Gender :
          {currentUserData?.gender === 'female'?
          <span className="text-medium font-semibold"><FaFemale className="inline mb-1.5"/>Female</span>:
          <span className="text-medium font-semibold"><FaMale className="inline mb-1.5"/>Male</span>}
          </p>
          </div> 
        </div>
      </div>
      <div className="w-full mb-8 sm:w-1/2 md:w-2/3 self-start flex flex-col items-center justify-center">
        {showOutlet?<Outlet/>:<></>}
        <AddPost />
        {isLoading?
        <div className='flex justify-center items-center'>
          <span className="loader"></span>
        </div>:
        <div className={`flex flex-col items-center}` }>
          <div className='mt-6 gap-3'>
            {data?.data?.data?.posts.map((post)=>{
                return <Post post={post} key={post._id} />
            })}
          </div>
        </div>}
      </div>
    </div>
  );
}
