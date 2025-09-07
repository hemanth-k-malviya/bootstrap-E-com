import React from 'react'
import Header from '../Common/Header'
import BestSelling from './BestSelling'
import TrendingProducts from './TrendingProducts'

export default function Right({productData}) {
    return (
        <>
            <Header />
            <BestSelling productData={products} />
            <TrendingProducts productData={products} />
        </>
    )
}
