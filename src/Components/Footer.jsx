import  Pacific from '../assets/Pacific Group.png'
import { FaGoogle } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { CiInstagram } from "react-icons/ci";
import { FaLinkedin } from "react-icons/fa6";

export const Footer = () => {
  return (
    <div className='ml-20 mt-8'>
      <img src={Pacific} alt='Logo-2'></img>
      <p className='font-open' >Build a modern and creative<br/> website with crealand</p>
      <div className='flex space-x-4 mt-4'>
        <FaGoogle className='bg-gray-400 rounded-full ' />
        <FaTwitter />
        <CiInstagram className='bg-gray-400 rounded-full'  />
        <FaLinkedin  className='bg-gray-400 rounded-full'  />
       <div  classNmae='flex mt-20'>
       <div className='flex-col absolute top-1140 left-99 mt-3 mt-40'>
        {/* Products */}
        <h5 className='font-open mb-4' >Landingpage</h5>
        <p className='font-open mb-4' >Product</p>
        <p className='mb-3' >Features</p>
        <p className='mb-3'>Documentation</p>
        <p className='mb-3'>Referral Program</p>
        <p className='mb-3'>Pricing</p>

       </div>
       <div className='absolute left-145 top-1143 mt-37' >
       {/* Services */}
        <h5 className='font-open mb-4' >Services</h5>
        <p className='font-open mb-4' >Documentation</p>
        <p className='mb-3' >Design</p>
        <p className='mb-3'>Illustrations</p>
        <p className='mb-3'>UI Kit</p>
        <div className='absolute left-59 top-0 '>
        {/*Company  */}
        <h5 className='font-open mb-4' >Company</h5>
        <p className='mb-3' >About</p>
        <p className='mb-3'>Terms</p>
        <p className='mb-3'>Privacy Policy</p>
        <p className='mb-3'>Careers</p>
        <div className='absolute left-49 top-0'>
          {/* More */}
        <h5 className='font-open mb-4' >More</h5>
        <p className='mb-3' >Documentation</p>
        <p className='mb-3'>License</p>
        <p className='mb-3'>Changelog</p>
      

        </div>

        </div>
           

        </div>
       </div>
  
      </div>
    </div>
  )
}
export default Footer