import Logo from '../assets/Logo.png'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (



    <div className='Navbar_1 flex mt-5px'>

      <img src={Logo} />

      <div className='Navbar_list m-auto'>

        <div>
          <ul className=' flex justify-center gap-5 text-16px font-open line-height-100% w-536px h-22px'>

            <div>

              <div>
              </div>

              <li className='cursor-pointer '>Home</li>
            </div>
            <div>



              <div>
                <li className='cursor-pointer'>Pages


                </li>


              </div>
            </div>
            <div>

              <li className='cursor-pointer' >Services</li>
            </div>
            <div>
              <li className='cursor-pointer' >Portfolio</li>

            </div>
            <div>

              <li className='cursor-pointer'>Blog</li>
            </div>
            <div>

              <li >Contact US</li>
            </div>


          </ul>

        </div>


      </div>

      <div className='Nav_Switch flex'>
        <div className='Nav_button mr-19 bg-green-400 px-5 flex justify-center items-center rounded-10px text-white w-150px h-56px '>
          <Link className='#' to='/'>Call Now</Link>
        </div>
      </div>
    </div>

  )
}

export default Navbar