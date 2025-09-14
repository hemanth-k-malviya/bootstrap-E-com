import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import Products from './Products';
import Header from '../Common/Header';
import ProductPlaceHolder from './ProductPlaceHolder';
import { Link } from 'react-router';

export default function ProductListing() {

    const [categories, setCategories] = useState([]);
    const [barands, setBarands] = useState([]);
    const [products, setProducts] = useState([]);
    const [filterCategory, setFilterCategory] = useState([]);
    const [filterBrands, setFilterBrands] = useState([]);
    const [priceFrom, setpriceFrom] = useState('');
    const [priceTo, setPriceTo] = useState('');
    const [sorting, setSorting] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    let [currenPage, setCurrentPage] = useState(1)

    useEffect(() => {
        axios.get('https://wscubetech.co/ecommerce-api/categories.php')
            .then((result) => {
                setCategories(result.data.data)
            })
            .catch(() => {
                toast.error("Something Went Wrong!")
            });
    }, []);

    useEffect(() => {
        axios.get('https://wscubetech.co/ecommerce-api/brands.php')
            .then((result) => {
                setBarands(result.data.data)
            })
            .catch(() => {
                toast.error("Something Went Wrong!")
            });
    }, []);

    useEffect(() => {
        axios.get('https://wscubetech.co/ecommerce-api/products.php', {
            params: {
                limit: 12,
                page: currenPage,
                categories: filterCategory.toString(),
                brands: filterBrands.toString(), // <-- add this line
                price_from: priceFrom,
                price_to: priceTo,
                sorting: sorting
            }
        })
            .then((result) => {
                setProducts(result.data.data)
                setIsLoading(false)
            })
            .catch(() => {
                toast.error("Something Went Wrong!")
            });
    }, [filterCategory, filterBrands, priceFrom, sorting, currenPage]); // <-- add filterBrands here


    const handleFilterCategory = (slug) => {

        if (filterCategory.includes(slug)) {
            let data = filterCategory.filter((v) => {
                if (v != slug)
                    return v;
            })
            setFilterCategory([...data]);
            setIsLoading(true);
        }
        else {
            let data = [...filterCategory, slug]
            setFilterCategory(data)
        }

    }
    const handleFilterBrand = (slug) => {

        if (filterBrands.includes(slug)) {
            let data = filterBrands.filter((v) => {
                if (v != slug)
                    return v;
            })
            setFilterBrands([...data]);
            setIsLoading(true);
        }
        else {
            let data = [...filterBrands, slug]
            setFilterBrands(data)

        }

    }

    const priceFIlter = (from, to) => {
        setIsLoading(true);
        setpriceFrom(from)
        setPriceTo(to)
    }

    const filterSorting = (value) => {
        setSorting(value);
        setIsLoading(true);
    }
    const pagination = (type) => {
        if (type == 'plus') {
            setIsLoading(true);
            currenPage++;
            setCurrentPage(currenPage)
        } else {
            if (currenPage > 1) {
                currenPage--;
                setCurrentPage(currenPage);
            }
        }
    }
    return (
        <>
          
            <div className="overlay d-none"></div>
            <div className="search-section">
                <div className="container-fluid container-xl">
                    <div className="row main-content ml-md-0 ">
                        <div className="sidebar col-md-3 px-0">
                            <h1 className="border-bottom filter-header d-flex d-md-none p-3 mb-0 align-items-center">
                                <span className="mr-2 filter-close-btn">
                                    X
                                </span>
                                Filters
                                <span className="ml-auto text-uppercase">Reset Filters</span>
                            </h1>
                            <div className="sidebar__inner overflow-y-scroll" style={{ maxHeight: '70vh' }}>
                                <div className="filter-body">
                                    <div>

                                        {
                                            categories.length > 1
                                                ?
                                                <>
                                                    <h2 className="border-bottom filter-title">All Categories</h2>
                                                    <div className="mb-30 filter-options ">
                                                        {
                                                            categories.map((v, i) => {
                                                                return (
                                                                    <div className="custom-control custom-checkbox mb-3 ">
                                                                        <input onClick={() => handleFilterCategory(v.slug)} type="checkbox" className="custom-control-input me-2" id={v.slug} />
                                                                        <label className="custom-control-label" for={v.slug}>{v.name}</label>
                                                                    </div>
                                                                )
                                                            })
                                                        }

                                                    </div>

                                                </>
                                                :
                                                ''
                                        }


                                        {/* <!--seating option end-->/ */}
                                        {
                                            barands.length > 1
                                                ?
                                                <>
                                                    <h2 className="border-bottom filter-title">Brands</h2>
                                                    <div className="mb-30 filter-options">
                                                        {
                                                            barands.map((v, i) => {
                                                                return (
                                                                    <div className="custom-control custom-checkbox mb-3" key={v.slug}>
                                                                        <input onClick={() => handleFilterBrand(v.slug)} type="checkbox" className="custom-control-input me-2" id={v.slug} />
                                                                        <label className="custom-control-label" htmlFor={v.slug}>{v.name}</label>
                                                                    </div>
                                                                )
                                                            })
                                                        }

                                                    </div>

                                                </>
                                                :
                                                ''
                                        }


                                        {/* <!-- cusine filters end --> */}

                                        <h2 class="border-bottom filter-title">Price Range</h2>
                                        <div class="mb-3 filter-options" id="services-options">
                                            <div class="custom-control custom-checkbox mb-3">
                                                <input onClick={() => { priceFIlter(0, 250) }} type="radio" name='price' className="custom-control-inputc me-2" id="Rs.0-250" />
                                                <label class="custom-control-label" for="Rs.0-250">Rs.0 to Rs.250</label>
                                            </div>
                                            <div class="custom-control custom-checkbox mb-3">
                                                <input onClick={() => { priceFIlter(521, 500) }} type="radio" name='price' className="custom-control-inputc me-2" id="Rs.251-500" />
                                                <label class="custom-control-label" for="Rs.251-500">Rs.251 to Rs.500</label>
                                            </div>
                                            <div class="custom-control custom-checkbox mb-3">
                                                <input onClick={() => { priceFIlter(501, 750) }} type="radio" name='price' className="custom-control-inputc me-2" id="Rs.501-750" />
                                                <label class="custom-control-label" for="Rs.501-750">Rs.501 to Rs.750</label>
                                            </div>
                                            <div class="custom-control custom-checkbox mb-3">
                                                <input onClick={() => { priceFIlter(501, 750) }} type="radio" name='price' className="custom-control-inputc me-2" id="Rs.701-1000" />
                                                <label class="custom-control-label" for="Rs.701-1000">Rs.701 to Rs.1000</label>
                                            </div>
                                            <div class="custom-control custom-checkbox mb-3">
                                                <input onClick={() => { priceFIlter(1001, '') }} type="radio" name='price' className="custom-control-inputc me-2" id="Rs.1001 " />
                                                <label class="custom-control-label" for="Rs.1001 ">Rs.1001 to Above</label>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="content col-md-9">
                            <div class="d-flex justify-content-between border-bottom align-items-center">
                                <h2 class="title">Products</h2>
                                <div class="filters-actions">
                                    <div>
                                        <button class="btn filter-btn d-md-none"><svg xmlns="http://www.w3.org/2000/svg" class="mr-2" height="24px" viewBox="0 0 24 24" width="24px" fill="#000000"><path d="M0 0h24v24H0V0z" fill="none" /><path d="M3 18h6v-2H3v2zM3 6v2h18V6H3zm0 7h12v-2H3v2z" /></svg>
                                            Filter</button>
                                    </div>
                                    <div class="d-flex align-items-center">

                                        <div class="btn-group">
                                            <button type="button" class="btn btn-secondary dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
                                                Sort By
                                            </button>
                                            <ul class="dropdown-menu dropdown-menu-end">
                                                <li onClick={() => filterSorting(1)}><button className="dropdown-item cursor-pointer" type="button">Name ASC</button></li>
                                                <li onClick={() => filterSorting(2)}><button className="dropdown-item cursor-pointer" type="button">Name DESC</button></li>
                                                <li onClick={() => filterSorting(3)}><button className="dropdown-item cursor-pointer" type="button">Price ASC</button></li>
                                                <li onClick={() => filterSorting(4)}><button className="dropdown-item cursor-pointer" type="button">Price DESC</button></li>
                                                <li onClick={() => filterSorting(5)}><button className="dropdown-item cursor-pointer" type="button">Discount ASC</button></li>
                                                <li onClick={() => filterSorting(6)}><button className="dropdown-item cursor-pointer" type="button">Discount DESC</button></li>
                                                <li onClick={() => filterSorting(7)}><button className="dropdown-item cursor-pointer" type="button">Rating Low to High</button></li>
                                                <li onClick={() => filterSorting(8)}><button className="dropdown-item cursor-pointer" type="button">Rating High to Low</button></li>

                                            </ul>
                                        </div>

                                    </div>
                                </div>
                            </div>
                            <div class="row row-gap-3 overflow-y-scroll" style={{ maxHeight: '70vh' }}>
                                {
                                    isLoading
                                        ?
                                        Array.from({ length: 12 }).map((_, i) => (
                                            <ProductPlaceHolder type={2} key={i}  />
                                        ))
                                        :
                                        products.length > 1
                                            ?
                                            products.map((v, i) => {
                                                return (
                                                    <Products type={2} data={v} key={i} />
                                                )
                                            })
                                            :
                                            "NO Records Found"
                                }

                            </div>

                            <div className="row my-4 justify-content-center">
                                <div className='col-1'>
                                    <button className='btn btn-primary' onClick={() => pagination('minus')} disabled={currenPage == 1 ? 'disabled' : ''}>Previous</button>
                                </div>
                                <div className='col-1 mx-5'>
                                    <button className='btn btn-primary' onClick={() => pagination('plus')}>Next</button>
                                </div>


                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}
