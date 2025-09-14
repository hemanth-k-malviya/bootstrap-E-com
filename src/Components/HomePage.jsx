import React, { useEffect, useState } from 'react'
import Header from '../Common/Header'
import BestSelling from './BestSelling'
import TrendingProducts from './TrendingProducts'
import axios from 'axios'
import Footer from '../Common/Footer'


export default function HomePage() {

    const [products, setProducts] = useState([]);

    useEffect(() => {
        axios.get('https://wscubetech.co/ecommerce-api/products.php?limit=12')
            .then((result) => {
                setProducts(result.data.data);
            })
            .catch(() => {

            })

    }, [])



    return (
        <>
            <BestSelling productData={products} />
            <TrendingProducts productData={products} />
        </>
    )
}
