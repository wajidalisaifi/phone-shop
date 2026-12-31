import axios from "axios"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import Loading from '../assets/loading1.webm'
import Breadcrums from "./Breadcrums"
import { IoCarOutline, IoCartOutline } from "react-icons/io5"
import { useCart } from "../context/CartContext"


function SingleProduct() {

  const {addToCart} = useCart()

  const param = useParams()
  const [singleProduct, setSingleProduct] = useState('')


  const getSingleProdut = async () => {
    try {
      const response = await axios.get(`https://fakestoreapi.com/products/${param.id}`)
      const product = response.data
      setSingleProduct(product)
    } catch (error) {
      console.log(error)
    }
  }

  

  useEffect(() => {
    getSingleProdut()
  }, [])


  return (
    <div>
      {
        singleProduct ? <div className="px-4 pb-4 md:px-0">
          <Breadcrums title ={ singleProduct.title}/>
          <div className="  max-w-6xl mx-auto md:p-6 grid grid-col-1 md:grid-cols-2 gap-5  ">
            <div className="w-full flex justify-center items-center">
              <img src={singleProduct.image} alt={singleProduct.title} className=" rounded-2xl w-[300px] object-cover"/>
            </div>
            <div className="flex flex-col gap-6">
              <h1 className="md:text-3xl text-xl font-bold text-gray-800">{singleProduct.title}</h1>
              <div className="text-gray-700">{singleProduct.category?.toUpperCase()}</div>
              <p className="text-xl font-bold text-red-500">{singleProduct.price}</p>
              <p className="text-gray-600">{singleProduct.description}</p>
             
              {/* {items slector} */}
              <div className="flex items-center gap-4">
                <label  className="text-sm font-medium text-gray-700"> Quantity:</label>
                <input type="number" min={1} value={1} className="w-20 border border-gray-300 rounded-lg px-3 py-1 focus: outline-none focus:ring-2 focus:ring-red-500"  />
              </div>
              <div className="flex gap-4 mt-4">
                <button onClick={()=> addToCart(singleProduct)} className="flex gap-2 items-center px-6 py-2 bg-red-500 text-white rounded-md hover:bg-red-400"> <IoCartOutline className="w-6 h-6"/> add to cart</button>
              </div>
            </div>
          </div>
        </div>

          :
          <div className='flex justify-center items-center h-screen  '>
            <video className='w-[200px]' muted autoPlay loop>
              <source src={Loading} />
            </video>
          </div>
      }
    </div>
  )
}

export default SingleProduct