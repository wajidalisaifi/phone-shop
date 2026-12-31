import { Link, NavLink } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { FaCaretDown } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import { Show, SignInButton, SignUpButton, UserButton } from '@clerk/react'
import { useState } from 'react'
import { CgClose } from "react-icons/cg";
import { useCart } from '../context/CartContext';
import { HiMenuAlt1, HiMenuAlt2 } from 'react-icons/hi';
import ResponsiveMenu from './ResponsiveMenu';




function Navbar({ location, getLocation,openDropdown,setOpenDropdown }) {

  const {cartItems} = useCart()
  const [openNav, setOpenNav] = useState(false)

  const toggleDropdown = () => {
    setOpenDropdown(!openDropdown)
  }


  return (
    <div className='bg-white  py-3  shadow-2xl px-4 md:px-0'>
      <div className='max-w-6xl  mx-auto flex justify-between items-center'>
        {/* {"logo section"} */}
        <div className=' flex gap-7 items-center '>
          <Link to={'/'}><h1 className='font-bold text-3xl'><span className='text-red-500 font-serif'>Z</span>eptro</h1></Link>
          <div className='md:flex gap-1 cursor-pointe text-gray-700 items-center hidden'>
            <MapPin className='text-red-500' />
            <span>{location ? <div className='-space-y-2.5'>
              <p>{location.state}</p>
              <p> {location.county}</p>

            </div> : "add address"}</span>
            <FaCaretDown onClick={toggleDropdown} />
          </div>
          {
            openDropdown ? <div className='w-[250px] h-max shadow-2xl  bg-white fixed top-16 left-60 z-50 border-2 p-5 border-gray-100 rounded-md'>
              <h1 className=' font-semibold mb-4 text-xl flex justify-between'>change Location <span onClick={toggleDropdown}> <CgClose /> </span></h1>
              <button onClick={getLocation} className='bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-400 '>detect my location</button>
            </div> : null
          }
        </div>
        {/* {Mane section} */}

        <nav className='flex gap-7 items-center relative '>
          <ul className=' md:flex gap-7 items-center text-xl font-semibold hidden'>
            <NavLink to={'/'} className={({ isActive }) => `${isActive ? "border-b-3 transition-all border-red-500" : "text-black"} cursor-pointer`}><li>Home</li></NavLink>
            <NavLink to={'/product'} className={({ isActive }) => `${isActive ? "border-b-3 transition-all border-red-500" : "text-black"} cursor-pointer`}><li>Product</li></NavLink>
            <NavLink to={'/about'} className={({ isActive }) => `${isActive ? "border-b-3 transition-all border-red-500" : "text-black"} cursor-pointer`}><li>About</li></NavLink>
            <NavLink to={'/contect'} className={({ isActive }) => `${isActive ? "border-b-3 transition-all border-red-500" : "text-black"} cursor-pointer`}><li>Contect</li></NavLink>

          </ul>
          <Link to={'/cart'} className='relative'>
            <IoCartOutline className='h-7 w-7 ' />
            <span className='bg-red-500 rounded-full px-2 absolute -top-3  -right-3 text-white'>{cartItems.length}</span>
          </Link>

          <div className='hidden md:block'>
            <Show when="signed-out">
              <SignInButton className='bg-red-500 text-white px-3 py-1 rounded-md cursor-pointer' />
            </Show>

            <Show when="signed-in">

              <UserButton />
            </Show>
          </div>
          {
            openNav ? <HiMenuAlt2 onClick={()=> setOpenNav(false)} className='h-7 w-7 md:hidden'/> : <HiMenuAlt1 onClick={()=> setOpenNav(true)} className='h-7 w-7 md:hidden' />
          }
        </nav>
      </div>
      <ResponsiveMenu openNav={openNav} setOpenNav={setOpenNav}/>
    </div>
  )
}

export default Navbar