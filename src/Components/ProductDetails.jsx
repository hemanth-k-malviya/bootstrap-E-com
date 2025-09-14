import axios from 'axios';
import React, { useState } from 'react'
import { useEffect } from 'react';
import { useParams } from 'react-router';
import { toast } from 'react-toastify';

export default function ProductDetails() {
    const params = useParams();

    const [ProductDetails, setProductDetails] = useState('');
    const [productImage, setProductImage] = useState([]);
    const [qty, setQty] = useState(1);
    const [currentImage, setCurrentImage] = useState([]);

    const handleQtyChange = (type) => {
        setQty(prev =>
            type === "add" ? prev + 1 : prev > 1 ? prev - 1 : 1
        );
    };

    useEffect(() => {
        axios.get(`https://wscubetech.co/ecommerce-api/productdetails.php?id=${params.id}`)
            .then((result) => {
                setProductDetails(result.data.product)
                setProductImage(result.data.product.multiple_images)
                setCurrentImage(result.data.product.multiple_images[0])
            })
            .catch(() => {
                toast.error('Something Went Wrong!');

            })
    }, []);

    const changeImage = (url) => {
        setCurrentImage(url)
    }

    return (
        <div className="container py-5">
            <div className="row align-items-center">
                <div className="col-md-5 mb-4 mb-md-0 ">

                    
                    <img
                        src={currentImage}
                        className="img-fluid rounded shadow mb-3"
                        style={{ maxHeight: 350, objectFit: "contain" }}
                    />
                    <div className="d-flex flex-wrap gap-2">
                        {productImage.map((v, i) => (
                            <img
                                key={i}
                                src={v}
                                className={`rounded border ${productImage === v ? "border-primary" : "border-secondary"}`}
                                style={{ width: 67, height: 60, objectFit: "cover", cursor: "pointer" }}
                                onMouseOver={() => changeImage(v)}
                            />
                        ))}
                    </div>
                </div>
                <div className="col-md-7">
                    {/* Category Name */}
                    <div className="mb-2">
                        <span className="badge bg-secondary">
                            Category: {ProductDetails.category}
                        </span>
                    </div>
                    <h2 className="fw-bold text-primary mb-3">{ProductDetails.name}</h2>
                    <p className="mb-3">{ProductDetails.description}</p>
                    <h4 className="text-success mb-3">₹{ProductDetails.price}</h4>
                    <div className="mb-3">
                        <span className="badge bg-warning text-dark me-2">Discount: {ProductDetails.discount}%</span>
                        <span className="badge bg-info text-dark">Rating: {ProductDetails.rating}</span>
                    </div>
                    <div className="d-flex align-items-center gap-3 mb-4">
                        <span className="fw-semibold">Qty:</span>
                        <button
                            className="btn btn-outline-secondary px-2 py-1"
                            onClick={() => handleQtyChange("minus")}
                            disabled={qty <= 1}
                        >-</button>
                        <span className="px-3">{qty}</span>
                        <button
                            className="btn btn-outline-secondary px-2 py-1"
                            onClick={() => handleQtyChange("add")}
                        >+</button>
                    </div>
                    <div className="d-flex gap-3 mb-4">
                        <button className="btn btn-primary px-4 py-2">Add to Cart</button>
                        <button className="btn btn-warning px-4 py-2 text-dark fw-bold">Buy Now</button>
                    </div>
                    {/* Delivery Details and Return Policy */}
                    <div className="bg-light rounded p-3 mb-3 border">
                        <h5 className="fw-bold mb-2 text-primary">Delivery Details</h5>
                        <ul className="mb-2">
                            <li>Estimated Delivery: <span className="fw-semibold">2-5 business days</span></li>
                            <li>Free shipping on orders above ₹499</li>
                            <li>Cash on Delivery available</li>
                        </ul>
                        <h5 className="fw-bold mb-2 text-primary">Return Policy</h5>
                        <ul>
                            <li>Easy returns within <span className="fw-semibold">7 days</span> of delivery</li>
                            <li>Full refund for damaged or incorrect products</li>
                            <li>Contact support for hassle-free returns</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}


// wscubetech.co/ecommerce-api/productdetails.php?id=166
