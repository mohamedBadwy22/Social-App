import { useState } from 'react'
import { Link, Outlet } from 'react-router-dom'

export default function Settings() {

  const [isSelected, setIsSelected] = useState(false)
  function selectActive (selected) {
    if (selected==='password') {
      setIsSelected(true)
    } else if(selected==='photo') {
      setIsSelected(false)
    }
  }


  return (
    <div className='h-screen flex flex-col sm:flex-row'>
        <div className='bg-white py-8 sm:w-1/3 md:w-1/4 flex flex-col-reverse justify-center items-center gap-6'>
            <Link onClick={()=>selectActive('password')} to='changePassword' className={`${isSelected?'text-2xl text-background font-bold':''} text-center`}>Change Your Password</Link>
            <Link to='' onClick={()=>selectActive('photo')} className={`${!isSelected?'text-2xl text-background font-bold':''} text-center`}>Upload Your Profile Photo</Link>
        </div>
        <div className='sm:w-2/3 md:w-3/4 flex justify-center items-center h-full'>
            <Outlet/>
        </div>
    </div>
  )
}
