import React from 'react'

const Loader = () => {
  return (
    <div className=' animate-pulse bg-white p-4 rounded shadow'>
        <div className=' h-40 bg-gray-300 rounded'></div>
        <div className=' h-40 bg-gray-300 mt-4 w-3/4'></div>
        <div className=' h-40 bg-gray-300 mt-2 w-1/2'></div>
        

    </div>
  )
}

export default Loader