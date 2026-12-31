import axios from "axios"
import { createContext, useContext, useState } from "react"


export const DataContext = createContext()


export const DataProvider = ({ children }) => {

    const [data, setData] = useState()


    const fetchAllProduct = async () => {
        try {
            const res = await axios.get('https://fakestoreapi.com/products')
            const product = res.data
            setData(product)
        } catch (error) {
            console.log(error)
        }
    }

    const getUniqueCatagory = (data, property) => {
        let newVal = data?.map((curElem) => {

            return curElem[property]
        })
        newVal = ["All", ...new Set(newVal)]
        return newVal
    }
    const categoryOnlyData = getUniqueCatagory(data, "category")
    const brandOnlyData = getUniqueCatagory(data, "id")

    return (
        <DataContext.Provider value={{ data, setData, fetchAllProduct, categoryOnlyData, brandOnlyData }}>
            {children}
        </DataContext.Provider>
    )
}
export const getData = () => useContext(DataContext)