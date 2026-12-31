import { useEffect } from 'react'
import { getData } from '../context/DataContext'
import { useNavigate } from 'react-router-dom'



function Category() {

    const { categoryOnlyData } = getData()
    const navigate = useNavigate()
   

    return (
        <div className='bg-[#101829]'>
            <div className='max-w-7xl  flex-wrap mx-auto flex gap-4 items-center justify-center  md:justify-around py-5 px-3'>
                {
                    categoryOnlyData?.map((item, index) => {
                        return <div key={index}>
                            
                            <button onClick={()=> navigate(`/category/${item}`) } className='uppercase bg-gradient-to-r from-red-500 to-purple-500 text-white px-3 py-1 rounded-md cursor-pointer'>{item}</button>
                        </div>
                    })
                }
            </div>
        </div>
    )
}

export default Category