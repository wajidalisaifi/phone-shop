import React from 'react'
import banner from '../assets/banner5.jpg'

function MidBanner() {
  return (
    <div className='bg-gray-100 md:py-18'>
        <div className='relative max-w-6xl mx-auto md:rounded-2xl pt-28 bg-cover bg-center h-[550px] md:h-[600px]' style={{backgroundImage:`url(${banner})`,backgroundPosition:"center", backgroundAttachment:"fixed"}}>
            <div className='absolute inset-0 bg-black/60 md:rounded-2xl bg-opacity-50 flex items-center justify-center'>
                <div className='text-white text-center px-4'>
                    <h1 className='text-3xl md:text-5xl lg:text-6xl font-bold mb-4'>Next-Gen Electronics at your fingertips</h1>
                    <p className='text-lg md:text-xl mb-6'>Discover the latest  tech innovation with unbealable price and free shoping on all order</p>
                     <button className='bg-gradient-to-r from-red-500 to-purple-500 text-white px-4 py-2 md:px-6 md:py-3 rounded-lg cursor-pointer mt-2 transition duration-30'>shop now</button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default MidBanner