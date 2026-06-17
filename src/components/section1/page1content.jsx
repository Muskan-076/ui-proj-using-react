import React from 'react'
import Leftcontent from './LeftContent'
import Rightcontent from './RightContent'

const page1content = () => {
  return (
    <div className='py-10 flex gap-10 items-center px-18 h-[90vh]'>
        <Leftcontent />
        <Rightcontent />
      
    </div>
  )
}

export default page1content
