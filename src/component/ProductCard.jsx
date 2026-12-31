import React from 'react'
import { IoCartOutline, IoLinkOutline } from 'react-icons/io5'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function ProductCard({ product }) {

    const navigate = useNavigate()
    const {addToCart} = useCart()
    

    return (
        <div className='relative border-gray-100  rounded-2xl cursor-pointer hover:scale-110 hover:shadow-2xl transition-all p-2 md:h-[420px] h-[340px]'>
            <img onClick={()=> navigate(`/product/${product.id}`)} src={product.image} alt="" className='bg-gray-100  h-[200px] w-[200px] md:h-[250px] md:w-[300px]' />

            <h1 className='line-clamp-1 p-1 font-semibold'>{product.title} </h1>
            <p className='my-1 text-lg text-gray-800 font-bold'>${product.price}</p>
            <button onClick={()=> addToCart(product)} className='flex justify-center items-center w-full gap-1 cursor-pointer bg-red-500 py-2 px-3 text-lg text-white rounded-md font-semibold hover:bg-red-400'><IoCartOutline className='w-6 h-6' /> add to cart</button>
        </div>
    )
}

export default ProductCard