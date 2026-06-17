import React from 'react'
import { ArrowUpRight } from 'lucide-react';

const LeftContent = () => {
    return (
        <div className='h-full flex flex-col justify-between w-1/3'>
            <div className='p-6'>
                <h3 className='mb-7 text-5xl font-bold'>Prospective <br/><span>Customer</span> <br/> <span>Segmentation</span></h3>
                <p className='text-xl font-medium text-gray-600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Est iste repellendus recusandae error? Tempore soluta, omnis dolorem iure aut nemo.</p>
            </div>
            <div >
                <ArrowUpRight size={80} />

            </div>
        </div>
    )
}

export default LeftContent
