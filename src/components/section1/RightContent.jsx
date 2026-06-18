import React from 'react'
import Rightcard from './Rightcard'

const RightContent = (props) => {
  return (
    <div id='right' className='h-full w-2/3 rounded-4xl overflow-x-auto flex flex-nowrap gap-10 p-6'>
        {props.users.map(function(elem, idx){

            return <Rightcard key={idx} color={elem.color} id={idx} img={elem.img} tag={elem.tag}/>
        })}
        
    </div>
  )
}

export default RightContent
