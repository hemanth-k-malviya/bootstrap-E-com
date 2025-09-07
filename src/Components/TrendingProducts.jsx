import React, { useState } from 'react'
import Products from './Products'


export default function TrendingProducts({ productData,data }) {
 
    return (
        <>
            <div className="container-fluid">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <h1 className='text-center p-4'> Trending Products </h1>
                        </div>
                    </div>
                    <div className="row mt-3 row-gap-3">
                        {
                            productData.map((v,i) => {
                                return (
                                    <Products type="1" key={i} data={v} />
                                )
                            })
                        }


                    </div>
                </div>
            </div>
        </>
    )
}
