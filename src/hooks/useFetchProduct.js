import { useState, useEffect } from "react"

export function useFetchProduct() {

    const [loading, setLoading] = useState(false)
    const [product, setProduct] = useState([])
    const [error, setError] = useState("")

    useEffect(() => {
        async function fetchProduct() {
            try {
                setLoading(true)
                const response = await fetch('https://dummyjson.com/products')

                if (!response.ok) {
                    throw new Error("HTTP Error!")
                }
                const data = await response.json()
                setProduct(data.products)
                setError("")
            } catch (error) {
                setError(error.message)
            } finally {
                setLoading(false)
            }
        }
        fetchProduct()
    }, [])

    return { product, loading, error }
}