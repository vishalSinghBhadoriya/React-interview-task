import React from 'react'
import { usePosts } from '../context/PostContext'

export const ViewToggle = () => {
    const {toggleView}=usePosts();
  return (
    <div className='toggle'>
        <button onClick={toggleView}>Toggle view</button>
    </div>
  )
}
