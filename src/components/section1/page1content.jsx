import React from 'react'
import Leftcontent from './LeftContent'
import Rightcontent from './RightContent'

const Page1content = (props) => {
  return (
    <div className='pb-16  flex gap-10 items-center px-18 h-[90vh]'>
        <Leftcontent />
        <Rightcontent users={props.users}/>
      
    </div>
  )
}

export default Page1content
