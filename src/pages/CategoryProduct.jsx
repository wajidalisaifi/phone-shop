import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import Loading from '../assets/loading1.webm'
import { ChevronLeft } from "lucide-react"
import ProductListView from "../component/ProductListView"



function CategoryProduct() {

    const [categoryData, setCategoryData] = useState([])
    const param = useParams()
    const category = param.category
    const navigate = useNavigate()



    const getFilterData = async () => {
        try {
            const response = await axios.get(`https://fakestoreapi.com/products/category/${category}`)
            const data = response.data
            setCategoryData(data)
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(() => {
        getFilterData()
        window.scrollTo(0,0)
    }, [])

    return (
        <div>
            {
                categoryData.length > 0 ? (

                    <div className="max-w-6xl  m-auto px-4 mt-10 mb-10">

                        <button onClick={()=> navigate("/")} className="bg-gray-800 flex items-center px-3 py-1 rounded-md mb-5 cursor-pointer text-white justify-center hover:bg-gray-600"> <ChevronLeft /> Back</button>

                        {
                            categoryData.map((product,index)=> {
                                return <ProductListView key={index} product={product} />
                            })
                        }

                    </div>
                )
                    :
                    (
                        <div className="flex justify-center atems-center h-[400px] mt-5 ">
                            <video loop muted autoPlay>
                                <source src={Loading} type="video/webm" />
                            </video>
                        </div>
                    )
            }
        </div>
    )
}

export default CategoryProduct