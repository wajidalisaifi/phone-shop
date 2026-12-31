import React from 'react'
import { useNavigate } from 'react-router-dom'

function Breadcrums({title}) {
    const navigate = useNavigate()
    return (
        <div className=' max-w-6xl mx-auto my-10'>
            <h1 className='text-xl text-gray-700 font semibold'><span className='cursor-pointer' onClick={()=> navigate('/')}>Home</span> / <samp className='cursor-pointer' onClick={()=> navigate('/product')}> product </samp><span>{title}</span></h1>
        </div>
    )
}

export default Breadcrums