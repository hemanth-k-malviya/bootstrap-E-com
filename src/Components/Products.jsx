import React, { useContext, useState } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router';
import { toast } from 'react-toastify';
import { Context } from './ContextAPI';


export default function Products({ type, data }) {
    const [qty, setQty] = useState(1);

    const handleQtyChange = (type) => {
        setQty(prev =>
            type === "add" ? prev + 1 : prev > 1 ? prev - 1 : 1
        );
    };

    const { cartItem, setCartItem, addToCart } = useContext(Context);

    return (
        < >
            <div className={type == 1 ? 'col-md-3' : 'col-md-4'}>


                <Card>
                    <Link to={`/product-list/details/${data.id}`} className='text-decoration-none'>
                        <Card.Img variant="top" src={data.image} className='mt-3' />
                    </Link>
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
                            <Button variant="primary " onClick={() => addToCart(data)}>Add to Cart</Button>
                            <button className="btn btn-warning  py-1 text-dark fw-bold">Buy Now</button>
                        </div>

                    </Card.Body>
                </Card>

            </div >
        </>
    )
}
