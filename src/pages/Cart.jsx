import { FaRegTrashAlt } from "react-icons/fa"
import { useCart } from "../context/CartContext"
import { LuNotebookText } from "react-icons/lu"
import { MdDeliveryDining } from "react-icons/md"
import { GiShoppingBag } from "react-icons/gi"
import { useUser } from "@clerk/react"
import emptyCart from '../assets/emptyCart.png'
import { useNavigate } from "react-router-dom"

function Cart() {

  const { cartItems, updateQuantity, deleteItem } = useCart()

  const navigate = useNavigate()



  const totalPrice = cartItems.reduce((total, item) => total + item.price, 0)

  return (
    <div className=' mt-10 max-w-6xl mx-auto mb-5 px-2 md:px-0'>
      {
        cartItems.length > 0 ? <div>
          <h1 className="font-bold text-2xl">My Cart : {cartItems.length}</h1>
          <div>
            <div className="mt-10">
              {cartItems.map((cart, index) => {
                return <div key={index} className=" bg-red-100 p-5 rounded-md flex items-center justify-between mt-3 w-full">
                  <div className="flex items-center gap-8">
                    <img src={cart.image} alt="" className="w-23 h-30" />
                    <div>
                      <h1 className="md:w-[300px] line-clamp-2">{cart.title}</h1>
                      <p className="text-red-500 font-semibold text-lg">{cart.price}</p>
                    </div>
                  </div>
                  <div className="bg-red-500 flex gap-5 p-2 rounded-md text-xl text-white hover:bg-red-400">
                    <button onClick={() => updateQuantity(cart.id, "decrease")} className="cursor-pointer ">-</button>
                    <span>{cart.quantity}</span>
                    <button onClick={() => updateQuantity(cart.id, "increase")} className="cursor-pointer  ">+</button>
                  </div>
                  <span className="hover:bg-white/90 transition-all rounded-full p-3 hover:shadow-2xl">
                    <FaRegTrashAlt onClick={() => deleteItem(cart.id)} className="text-red-500 text-2xl cursor-pointer" />
                  </span>
                </div>
              })}
            </div>

            {/* {input info..............} */}

            <div className="grid  md:grid-cols-2 grid-cols-1 md:gap-20">

              <div className="bg-gray-100 rounded-md p-7 mt-4 space-y-2">
                <h1 className="text-gray-800 font-bold text-xl"> Delivery info</h1>

                <div className="flex flex-col space-y-1">
                  <label htmlFor="">Full Name</label>
                  <input type="text" placeholder="enter name" className="p-2 rounded-md" />
                </div>

                <div className="flex flex-col space-y-1">
                  <label htmlFor="">Address</label>
                  <input type="text" placeholder="address" className="p-2 rounded-md" />
                </div>

                <div className="flex w-full gap-5">
                  <div className="flex flex-col space-y-1 w-full">
                    <label htmlFor="">state</label>
                    <input type="text" placeholder="enter state" className="p-2 rounded-md w-full" />
                  </div>
                  <div className="flex flex-col space-y-1 w-full ">
                    <label htmlFor="">post Code</label>
                    <input type="text" placeholder="enter post code" className="p-2 rounded-md w-full" />
                  </div>
                </div>


                <div className="flex w-full gap-5">
                  <div className="flex flex-col space-y-1 w-full">
                    <label htmlFor="">country</label>
                    <input type="text" placeholder="enter country" className="p-2 rounded-md w-full" />
                  </div>
                  <div className="flex flex-col space-y-1 w-full ">
                    <label htmlFor="">Phone number</label>
                    <input type="text" placeholder="enter phone number" className="p-2 rounded-md w-full" />
                  </div>
                </div>

                <button className="bg-red-500 text-white px-3 py-1 rounded-md cursor-pointer mt-3">submit</button>

                <div className="flex items-center justify-center w-full bg-gray-100">
                  --------- OR --------
                </div>
                <div className="flex  justify-center ">
                  <button className="bg-red-500 px-3 py-1 rounded-md text-white"> detect location </button>
                </div>

              </div>

              <div className="bg-green-100 border border-red-100 shadow-xl rounded-md p-7 mt-4 h-max space-y-2">
                <h1 className="text-gray-800 font-bold text-xl">Bill Details</h1>
                <div className="flex justify-between items-center">
                  <h1 className="flex gap-1 items-center text-gray-700"> <span><LuNotebookText /> </span> items total</h1>
                  <p>${totalPrice}</p>
                </div>

                <div className="flex justify-between items-center">
                  <h1 className="flex gap-1 items-center text-gray-700"><span> <MdDeliveryDining /> </span>Delivery charge</h1>
                  <p className="text-red-500 font-semibold"> <span className="line-through text-gray-600">$25 </span>FREE</p>
                </div>

                <div className="flex justify-between items-center">
                  <h1 className="flex gap-1 items-center text-gray-700"><span> <GiShoppingBag /> </span> Handling charge </h1>
                  <p className="text-red-500 font-semibold"> $5</p>
                </div>

                <hr className="text-gray-200 mt-2" />

                <div className="flex  items-center justify-between">
                  <h1 className="font-semibold text-lg">Grand total</h1>
                  <p className="font-semibold text-lg">${totalPrice + 5}</p>
                </div>

                <div>
                  <h1 className="font-semibold text-gray-700 mb-3 mt-7">apply promo code</h1>
                  <div className="flex gap-3">
                    <input type="text" placeholder="enter code" className="p-2 rounded w-full" />
                    <button className="bg-white px-4 border border-gray-200 py-1 cursor-pointer rounded-md">apply</button>
                  </div>
                </div>

                <button className="bg-red-500 text-white px-3 py-2 rounded-md w-full cursor-pointer mt-3">proceed to checkout</button>

              </div>


            </div>
          </div>

        </div>
          :

          <div className="flex flex-col gap-3 justify-center items-center h-[485px]">
            <h1 className="text-red-500 font-bold text-5xl text-muted">ho! no your cart is empty</h1>
            <img src={emptyCart} alt=""  className="w-[350px]"/>
            <button onClick={()=> navigate("/product")} className="bg-red-500 px-3 py-1 text-white rounded-md">continue shoping</button>
          </div>
      }
    </div>
  )
}

export default Cart