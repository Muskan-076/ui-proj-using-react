import React from 'react'
import { ArrowRight } from 'lucide-react';
const Rightcardcontent = (props) => {
  return (
    <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between'>
            <h2 className='bg-white rounded-full text-2xl font-semibold h-12 w-12 flex justify-center items-center'>{props.id+1}</h2>
            <div>
                <p className='text-xl text-shadow-2xs leading-relaxed text-white mb-14'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quod ab magni earum, nostrum iste voluptates.</p>
                <div className='flex justify-between'>
                    <button style={{backgroundColor:props.color}}className= 'font-medium text-white px-8 py-2 rounded-full'>
                        {props.tag}
                    </button>
                    <button className='font-medium text-white px-3 py-2 rounded-full'><ArrowRight size={15} />
                    </button>
                </div>
            </div>
        </div>
  )
}

export default Rightcardcontent
