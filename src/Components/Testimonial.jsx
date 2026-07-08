import Testimonial2 from './Testimonial2'
import { Rate } from 'antd';
import Avatar from '../assets/Avatar.png'
import Avatar2 from '../assets/Avatar2.png'
import Avatar3 from '../assets/Avatar3.png'
import { Checkbox } from 'antd';



export const Testimonial = () => {



 const onChange = e => {
  console.log(`checked = ${e.target.checked}`);
}
 
 
  return (
 
    <div>
     <Testimonial2 title='Testimonial' Leadder='---------------------' heading='What Our Customer Have To Says' Excerpt='We share common trends, strategies ideas, Opinion, short & log stories from the team behind company' ></Testimonial2>
       <div className='Services_insurance ml-41'>
              <div className='home_services flex absolute'>
               <div className='w-72 h-79 bg-white relative absolute top-9    duration-[9000]  ease-linear ...inset-shadow-sm inset-shadow-black  ' >
               
                <div className='mt-29'>
                   <Rate/>
                  <p>I received great customer service from the specialists who helped me. I would recommend to anyone who wants quality.</p>
                </div>
                 <img className="w-9 h-auto object-cover hover:scale-209 duration-700 ease-in transition-transform duration-300 "src={Avatar}alt=''  thumbWidth="w-80"  />
                <div  className='flex absolute top-58 left-16'>
                 <h6  className='font-open'>Viola Manisa</h6>
              
                   <div className='flex'>
                    <div className='absolute top-5 left-1 font-open'>
                   <Checkbox className=' rounded-full absolute -left-5' onChange={onChange}>
                    </Checkbox>
                    <div>
                    <p>Verified</p>
                    <div className='absolute top-0 left-14'>
                    <p>customer</p>

                    </div>

                    </div>
                    </div>
                    

                   </div>
                    
               
                 
                </div>
                
                </div> 
      
               <div className='w-79 h-79 bg-white ml-5  relative  absolute top-9   duration-[9000]  ease-linear inset-shadow-sm inset-shadow-black  ' >
                 <div className='w-72 h-79 ml-4 bg-white relative absolute top-9    duration-[9000]  ease-linear ...inset-shadow-sm inset-shadow-black  ' >
               
                <div className='mt-21'>
                   <Rate/>
                  <p>I received great customer service from the specialists who helped me. I would recommend to anyone who wants quality.</p>
                </div>
                 <img className="w-9 h-auto object-cover hover:scale-209 duration-700 ease-in transition-transform  " src={Avatar2}alt=''/>
                <div  className='flex absolute top-30 left-16'>
                 <h6  className='font-open'>Viola Manisa</h6>
              
                   <div className='flex'>
                    <div className='absolute top-5 left-1 font-open'>
                   <Checkbox className=' rounded-full absolute -left-5' onChange={onChange}>
                    </Checkbox>
                    <div>
                    <p>Verified</p>
                    <div className='absolute top-0 left-14'>
                    <p>customer</p>

                    </div>

                    </div>
                    </div>
                    

                   </div>
                    
               
                 
                </div>
                
                </div> 
             
                </div>          
               <div className='w-84 h-79 bg-white ml-5 relative  absolute top-9  transition duration-[9000ms] ease-linear ... inset-shadow-sm inset-shadow-black  ' >
                  <div className='w-83 h-20  bg-white border-black absolute left-5 right-10 top-11'>
         <div className='mt-21'>
                   <Rate/>
                  <p>I received great customer service from the specialists who helped me. I would recommend to anyone who wants quality.</p>
                </div>
                 <img  className="w-9 h-auto object-cover hover:scale-209 duration-700 ease-in  transition-transform  mt-3"  src={Avatar3}alt=''/>
               
                <div  className='flex absolute top-47 left-16'>
                 <h6  className='font-open'>Viola Manisa</h6>
              
                   <div className='flex'>
                    <div className='absolute top-5 left-1 font-open'>
                   <Checkbox className=' rounded-full absolute -left-5' onChange={onChange}>
                    </Checkbox>
                    <div>
                    <p>Verified</p>
                    <div className='absolute top-0 left-14'>
                    <p>customer</p>

                    </div>

                    </div>
                    </div>
                    

                   </div>
                    
               
                 
                </div>
                
                </div> 

                </div>
             
                </div>          
      
              </div>
      
            </div>
   
       
     

  )
}

export default Testimonial