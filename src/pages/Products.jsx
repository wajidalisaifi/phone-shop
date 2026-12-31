import React, { useState, useEffect } from 'react'
import { getData } from '../context/DataContext'
import Filtersection from '../component/Filtersection'
import Loading from '../assets/loading1.webm'
import ProductCard from '../component/ProductCard'
import Pagination from '../component/Pagination'
import found from '../assets/found.png'
import MobileFilter from '../component/MobileFilter'


function Products() {

  const { data, fetchAllProduct } = getData()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState("All")
  const [priceRange, setPriceRange] = useState([0, 5000])
  const [page, setPage] = useState(1)
  const [openFilter, setOpenFilter] = useState(false)


  
  useEffect(() => {
    fetchAllProduct()
  }, [])


  const categoryHandle = (e) => {
    setCategory(e.target.value)
    setPage(1)
    setOpenFilter(false)
  }

  const pageHandler = (selectedPage) => {
    setPage(selectedPage)
    window.scrollTo(0,0)
  }

  const filteredData = data?.filter((item) =>
    (item.category.toLowerCase().includes(search.toLowerCase())) &&
    (item.category === category || category === "All") &&
    (item.price >= priceRange[0] && item.price <= priceRange[1])
  )


  const dynamicPage = Math.ceil(filteredData?.length / 8)





  return (
    <div>
      <div className='max-w-6xl mx-auto px-4 mb-10 '>
        <MobileFilter openFilter={openFilter} setOpenFilter={setOpenFilter} search={search} setSearch={setSearch}  category={category} categoryHandler={categoryHandle} setCategory={setCategory} priceRange={priceRange} setPriceRange={setPriceRange}/>
        {
          data?.length > 0 ? (
            <>
              <div className='flex gap-8'>
                <Filtersection search={search} setSearch={setSearch} category={category} categoryHandler={categoryHandle} setCategory={setCategory} priceRange={priceRange} setPriceRange={setPriceRange} />

                {
                  filteredData?.length > 0 ? (
                    <div className='flex justify-center items-center flex-col'>
                      <div className='grid  grid-cols-2 gap-2 md:grid-cols-4 md:gap-7 mt-10'>
                        {
                          filteredData?.slice(page * 8 - 8, page * 8).map((product, index) => {
                            return (
                              <ProductCard key={index} product={product} />
                            )
                          })
                        }
                      </div>
                      <Pagination pageHandler={pageHandler} page={page} dynamicPage={dynamicPage} />
                    </div>
                  ) : (
                    <div className='flex justify-center items-center md:w-[900px] md:h-[600px]'>
                      <img src={found} className='w-[600px] h-[400px]' />
                    </div>
                  )
                }


              </div>

            </>

          ) : (

            <div className='flex justify-center items-center h-[500px]  '>
              <video className='w-[200px]' muted autoPlay loop>
                <source src={Loading} />
              </video>
            </div>

          )
        }
      </div>
    </div>
  )
}

export default Products