

const SecHead = ({title, heading, Leadder, Excerpt}) => {
  return (

    <div className='Services_heading mt-109 text-center'><h5 className='text-134 text-green-500 text-1xl'>{title}</h5>
          <h6>{Leadder}</h6>
        <h1 className='text-900 font-open text-3xl'>{heading}</h1>

            <p className='text-16'>{Excerpt}</p>

            </div>
  )
}

export default SecHead