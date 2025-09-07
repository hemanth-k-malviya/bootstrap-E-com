import React, { useState } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router';
export default function Products({ type, productData, data }) {
    const [qty, setQty] = useState(1);

    const handleQtyChange = (type) => {
        setQty(prev =>
            type === "add" ? prev + 1 : prev > 1 ? prev - 1 : 1
        );
    };

    return (
        <>
            <div className={type == 1 ? 'col-md-3' : 'col-md-4'}>
                <Link to={`/product-list/details/${data.id}`} className='text-decoration-none'>

                    <Card>
                        <Card.Img variant="top" src={data.image} className='mt-3' />
                        <Card.Body>
                            <Card.Title> {data.name} </Card.Title>
                            {/* <Card.Text>
                            {data.description}
                        </Card.Text> */}
                            <div className="d-flex justify-content-between">
                                <Card.Text className="fw-semibold mt-1">
                                    Rs.{data.price}
                                </Card.Text>
                                <div className="d-flex align-items-center gap-2 mb-3">
                                    <span className="fw-semibold">Qty:</span>
                                    <Button
                                        variant="outline-secondary"
                                        size="sm"
                                        onClick={() => handleQtyChange("minus")}
                                        disabled={qty <= 1}
                                    >-</Button>
                                    <span className="px-2">{qty}</span>
                                    <Button
                                        variant="outline-secondary"
                                        size="sm"
                                        onClick={() => handleQtyChange("add")}
                                    >+</Button>
                                </div>
                            </div>
                            <div className="d-flex justify-content-between">
                                <Button variant="primary">Add Cart</Button>
                                <button className="btn btn-warning px-4 py-2 text-dark fw-bold">Buy Now</button>
                            </div>

                        </Card.Body>
                    </Card>
                </Link>
            </div>
        </>
    )
}
