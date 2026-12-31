import { useNavigate } from "react-router-dom"
import { useCart } from "../context/CartContext"


function ProductListView({product}) {

    const navigate = useNavigate()

    const {addToCart} = useCart()
    
  return (
    <div className=" space-y-0 mt-2 rounded-md">
        <div className=" flex gap-7 items-center p-2">
            <img src={product.image} alt={product.title} className="h-35 w-28 md:h-60 md:w-50 cursor-pointer" onClick={()=>navigate(`/product/${product.id}`)}  />
            <div className="space-y-2 w-[205px]  md:w-auto ">
                <h1 className="font-bold  md:text-xl text-lg line-clamp-3  md:w-full  w-[210px]">{product.title}</h1>
                <p className="font-semibold text-2xl ">${product.price}</p>
                <p>FREE delevery <span className="font-semibold">Fry, 18 Apr </span> 
                    <br /> or fatest delevery <span className="font-semibold">tomorrow, 17 Apr</span> </p>
                <button onClick={()=> addToCart(product)} className="bg-red-500  px-3 py-1 rounded-md text-white hover:bg-red-400">add to cart</button>
            </div>
        </div>
    </div>
  )
}

export default ProductListView