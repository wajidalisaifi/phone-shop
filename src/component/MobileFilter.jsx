import { FaFilter } from 'react-icons/fa6'
import { getData } from '../context/DataContext'

function MobileFilter({ openFilter, setOpenFilter, search, setSearch, category, setCategory, categoryHandler, priceRange, setPriceRange }) {

  const { categoryOnlyData, brandOnlyData } = getData()

  const toggleFilter = () => {
    setOpenFilter(!openFilter)
  }

  return (

    <>
      <div className='flex itams-center justify-between md:hidden px-4 p-2 mt-5'>
        <h1 className='font-semibold text-xl'>filters</h1>
        <FaFilter onClick={() => toggleFilter()} className='text-gray-900' />
      </div>

      {
        openFilter ? <div className='p-2  md:hidden'>

          {/* {search section} */}
          <input type='text'
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder='search'
            className='p-2 bg-white rounded-md border-gray-400 border-2'
          />

          {/* {category } */}
          <h1 className='mt-5 font-semibold text-xl'>category</h1>
          <div className='flex flex-col mt-3 gap-2'>
            {categoryOnlyData?.map((item, index) => {
              return <div key={index} className='flex gap-2'>
                <input
                  type="checkbox"
                  value={item}
                  checked={category == item}
                  onChange={(e) => categoryHandler(e)}
                />
                <div className='cursor-pointer uppercase'>{item}</div>
              </div>
            })}
          </div>



          {/* {brand data} */}

          <h1 className='mt-1 font-semibold  text-xl'>brand</h1>

          <select name="" id="" className='bg-white w-full p-2 border-gray-200 border-2 rounded-md mt-3'

          >
            {
              brandOnlyData?.map((item, index) => {
                return (
                  <option key={index}>
                    {item}
                  </option>
                )
              })
            }
          </select>

          <div>

            <div>
              <label> price range: ${priceRange[0]} - ${priceRange[1]}</label>
            </div>
            <input type="range" min={0} max={5000} value={priceRange[1]} onChange={(e) => setPriceRange([0, Number(e.target.value)])} />
          </div>
          <button onClick={() => {  setSearch(""), setCategory("All"), setPriceRange([0, 5000]) }} className='bg-red-500 text-white px-3 py-1 rounded w-full mt-4'>reset filter</button>

        </div> : null
      }

    </>


  )
}

export default MobileFilter