
import Reinvent2 from './Reinvent2'
import Family from '../assets/Rectangle 5 (2).png'
import Family2 from '../assets/Rectangle 8.png'
import Family3 from '../assets/Rectangle 7.png'
const Reinvent = () => {
  return (
    <div> <Reinvent2 title= 'our tips for you' Leadder='------------' heading='Reinventing Your Protection' Excerpt='We share common trends, strategies ideas, opinion, short & log stories from the team behind company' ></Reinvent2>
    <div className='absolute bottom-1 top-790'>
        
         <img src={Family}alt='Family'/>
         <div className='w-326 absolute left-99 top-1'>
         
         <img src={Family2}alt='Family'/>
       
       <div className='absolute left-19'>
         <h5 className='w-326 font-open text-xl ml-7'>How to prevent and<br/> protect your family from<br/>
             Carbon monoxide</h5>
             <p className='w-308 font-open mt-5'>We share common trends, strategies<br/>
                ideas, opinion, short & log<br/>
stories from the team behind company.</p>

       </div>
             <div className='absolute left-100 top-1'>

             <img src={Family3}alt='Family3'/>
             </div>
         </div>
         
    </div>
      </div>
  )
}

export default Reinvent