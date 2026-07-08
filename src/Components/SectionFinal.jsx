

export const SectionFinal = () => {
  return (
    <div className='bg-gray-950 mt-120 h-80'>
      <div className='text-white text-3xl pt-29'>
        <h1 className='text-center'>Ready To Get Insured? Submit Your Request </h1>
        <h1 className='text-center'> And Hear Back As Soon As Tomorroe.</h1>
        <div className="text-center">
            <input className='bg-white text-black h-56px w-320px text-xl font-open rounded-8px absolute left-108 mt-2 type=email' placeholder='Your Emails'/>
            <button className='bg-green-400 justify-center items-center w-166px h-56px  rounded-10px absolute top-1111 left-171 flex gap-30 mt-29'>Get Started</button>
            <div className=' text-xs absolute pt-14 pl-108'>
              <p>Get a response tomorrow if you submit by 9pm today. If we received after<br/> 9pm will get a reponse the following day.</p>
            </div>
        </div>
      </div>
      
      </div>
  )
}


export default SectionFinal