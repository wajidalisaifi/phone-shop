import { UserButton, useUser } from '@clerk/react'
import React from 'react'
import { FaUserCircle } from 'react-icons/fa'
import { Link, NavLink } from 'react-router-dom'

function ResponsiveMenu({ openNav, setOpenNav }) {

    const { user } = useUser()

    return (
        <div className={`${openNav ? 'left-0' : '-left-[100%] '} bg-red-500 fixed h-screan w-[75%] top-0 bottom-0 z-20 flex-col justify-between bg-white px-8 pb-6 pt-16 text-black md:hidden rounded-r-xl shadow-md transition-all `}>
            <div>
                <div className='flex items-center justify-start gap-3'>
                    {
                        user ? <UserButton size={50} /> : <FaUserCircle size={50} />
                    }
                    <div>
                        <h1> hello,{user?.firstName}</h1>
                        <h1 className='text-sm text-slate-500'>premium user</h1>
                    </div>
                </div>

                <nav className="mt-12">
                    <ul className="flex flex-col gap-7 text-2xl font-semibold">

                        <NavLink to="/" end onClick={() => setOpenNav(false)}
                            className={` cursor-pointer` }>
                            <li>Home</li>
                        </NavLink>

                        <NavLink to="/product" onClick={() => setOpenNav(false)}
                            className={` cursor-pointer`}>
                            <li>Product</li>
                        </NavLink>

                        <NavLink to="/about" onClick={() => setOpenNav(false)}
                            className={` cursor-pointer`}>
                            <li>About</li>
                        </NavLink>

                        <NavLink to="/contect" onClick={() => setOpenNav(false)}
                            className={` cursor-pointer`}>
                            <li>Contact</li>
                        </NavLink>

                    </ul>
                </nav>
            </div>
        </div>
    )
}

export default ResponsiveMenu