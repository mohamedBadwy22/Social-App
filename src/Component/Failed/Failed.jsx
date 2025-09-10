import toast, { Toaster } from 'react-hot-toast'
import { GiCrossMark } from 'react-icons/gi'

export default function Failed() {

    toast.error('Check Your Network');

  return (
<>
    <Toaster position="bottom-right"/>
    <div className='h-screen flex justify-center items-center'>
      <div className='bg-white rounded-full flex justify-center items-center p-4 text-4xl sm:text-6xl'>
        Loading  <span className='text-red-600 text-6xl sm:text-8xl font-black'>Failed<GiCrossMark className='inline' /></span>
      </div>
    </div>
    </>
  )
}
