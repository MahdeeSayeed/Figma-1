
import { Link } from 'react-router-dom'
import Group1 from '../assets/Group 4.png'

const  Banner = () => {
  return (
    <div className='Banner_1 ' >
        < div className='banner_Title'>
      
        <div className='w-680 h-270px text-70 font-open line-height:90px mt-20'>
          <h1 className='text-6xl'>We Are Ready To<br></br> Make Your New<br></br> Life Happier.</h1>
          <p className='w-627  mt-100px mt-8'>We work with several leading insurance companies to secure<br></br> insurance coverages tailored to meet your needs.<br></br></p>

        </div>
        </div>
          <div className='Banner_anchor bg-green-300 w-39 text-white flex justify-center items-center py-2 rounded-10px mt-5'>
            <Link to='#'>Get a consultation</Link>

          </div>
          
          <div className=''>

          <img className='ml-169 absolute -bottom-49 w-572.9661254882812  h-640.9334716796875 'src={Group1}alt=''/>
          </div>
        </div>
   
  )
}

export default  Banner