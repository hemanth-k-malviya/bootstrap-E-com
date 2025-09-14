import React, { useContext, useEffect, useState } from 'react'
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import logo from '../../public/logo.png'
import delivery from '../../public/istockphoto-1200224470-612x612.jpg'
import { ToastContainer } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';
import { FaCartShopping } from 'react-icons/fa6';
import { RxCross2 } from 'react-icons/rx';
import { BiSolidNotepad } from 'react-icons/bi';
import { RiEBike2Fill } from 'react-icons/ri';
import { IoInformationCircleOutline } from 'react-icons/io5';
import { MdShoppingBag } from 'react-icons/md';
import { motion, AnimatePresence } from 'framer-motion';
import { Context } from '../Components/ContextAPI';
import { Links } from 'react-router';

export default function Header() {
    const navigate = useNavigate();
    const [showModal, setshowModal] = useState(false);

    const item = () => {
        setshowModal(!showModal)
    }

    const { cartItem, setCartItem } = useContext(Context);

    const handleQuantityChange = (id, type) => {
        const updatedCart = cartItem.map(item => {
            if (item.id === id) {
                let newQty = type === "add" ? item.quantity + 1 : item.quantity - 1;
                if (newQty < 1) newQty = 1;
                return { ...item, quantity: newQty };
            }
            return item;
        });
        setCartItem(updatedCart);
        localStorage.setItem('cartItem', JSON.stringify(updatedCart));
    };

    const [totalAmount, setTotalAmount] = useState(0);

    useEffect(() => {
        let total = 0;
        cartItem.forEach((item) => {
            const price = Number(item.price) || 0; // fallback to 0 if price is invalid
            const quantity = Number(item.quantity) || 1; // fallback to 1 if quantity is invalid
            total += price * quantity;
        });
        setTotalAmount(total);
    }, [cartItem]);



    return (
        <>
            <ToastContainer />
            <div className="w-100 position-sticky top-0 z-3" style={{ background: "#fff", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", minHeight: "90px" }}>
                <Navbar expand="lg" className="px-3" style={{ minHeight: "90px" }}>
                    <Container fluid>
                        <Link to='/'>
                            <Navbar.Brand>
                                <img
                                    src={logo}
                                    alt=""
                                    style={{
                                        height: "90px",
                                        width: "auto",
                                        objectFit: "contain",
                                        maxHeight: "80px"
                                    }}
                                />
                            </Navbar.Brand>
                        </Link>
                        <Navbar.Toggle aria-controls="navbarScroll" />
                        <Navbar.Collapse id="navbarScroll">
                            <Nav
                                className="me-auto my-2 my-lg-0"
                                style={{ maxHeight: '100px' }}
                                navbarScroll
                            >
                                <Nav.Link as={Link} to="/" className='text-decoration-none'>Home</Nav.Link>
                                <Nav.Link as={Link} to="/product-list" className='text-decoration-none'>Product</Nav.Link>
                                <Nav.Link as={Link} to="/about-us" className='text-decoration-none'>About us</Nav.Link>
                                <Nav.Link as={Link} to="/contact-us" className='text-decoration-none'>Contact us</Nav.Link>
                            </Nav>
                            <Form className="d-flex ">
                                <Form.Control
                                    type="search"
                                    placeholder="Search"
                                    className="me-2"
                                    aria-label="Search"
                                />
                                <Button variant="primary">Search</Button>
                            </Form>
                            {/* Add to Cart Button */}
                            <Button
                                variant="success"
                                className="ms-3 position-relative d-flex align-items-center"
                                onClick={item}
                            >
                                <FaCartShopping className="me-2" />view Cart
                                <span
                                    className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                                    style={{ fontSize: "0.8rem" }}
                                >
                                    {cartItem.length}

                                    <span className="visually-hidden">unread messages</span>
                                </span>
                            </Button>
                            <AnimatePresence>
                                {showModal && (
                                    <motion.div
                                        initial={{ x: 500, opacity: 0, scale: 0.95 }}
                                        animate={{ x: 0, opacity: 1, scale: 1 }}
                                        exit={{ x: 500, opacity: 0, scale: 0.95 }}
                                        transition={{
                                            type: "spring",
                                            stiffness: 80,      // lower stiffness for slower motion
                                            damping: 22,        // slightly higher damping for smoothness
                                            mass: 0.9,          // a bit heavier for slower effect
                                            delay: 0.08         // small delay for extra smoothness
                                        }}
                                        className="itemss z-3 position-fixed top-0 end-0 bg-light"
                                        style={{
                                            width: "400px",
                                            maxWidth: "100vw",
                                            height: "100vh",
                                            boxShadow: "0 0 20px rgba(0,0,0,0.15)",
                                            overflowY: "auto"
                                        }}
                                    >
                                        <div className='bg-white d-flex justify-content-between p-3 cart'>
                                            <h3 className='fs-5'>My Cart</h3>
                                            <span onClick={item}> <RxCross2 className='mt-1 fs-5' /></span>
                                        </div>
                                        <div>
                                            <div className="w-100 rounded-3 mt-2 bg-white m-auto p-3">
                                                <div className="d-flex">
                                                    <img src={delivery} alt="" style={{ width: 50, height: 45, marginLeft: 10 }} />
                                                    <div className='ms-3'>
                                                        <h3 className='fw-bold fs-6'>Delivery in 8 minutes</h3>
                                                        <p>Shipment of items</p>
                                                    </div>
                                                </div>
                                                {
                                                    cartItem.length > 0 ? (
                                                        cartItem.map((v, i) => (
                                                            <div className="mt-3 d-flex align-items-center border-bottom pb-3" key={i}>
                                                                <img
                                                                    src={v.image}
                                                                    alt={v.name}
                                                                    style={{
                                                                        width: 65,
                                                                        height: 65,
                                                                        borderRadius: 12,
                                                                        objectFit: "cover",
                                                                        boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
                                                                    }}
                                                                />
                                                                <div className="ms-3 flex-grow-1">
                                                                    <p className="mb-1 fw-semibold text-dark">{v.name}</p>
                                                                    <p className="mb-0 text-muted">
                                                                        <span className="fw-bold text-success">₹{v.price}</span> x {v.quantity} = <span className="fw-bold text-primary">₹{v.quantity * v.price}</span>
                                                                    </p>
                                                                </div>
                                                                <div className="d-flex align-items-center gap-2">
                                                                    <button
                                                                        className="btn btn-outline-danger btn-sm"
                                                                        onClick={() => handleQuantityChange(v.id, "minus")}
                                                                        disabled={v.quantity <= 1}
                                                                        title="Decrease quantity"
                                                                        style={{ width: 32, height: 32, fontWeight: "bold" }}
                                                                    >-</button>
                                                                    <span className="fw-bold fs-5 text-secondary">{v.quantity}</span>
                                                                    <button
                                                                        className="btn btn-outline-success btn-sm"
                                                                        onClick={() => handleQuantityChange(v.id, "add")}
                                                                        title="Increase quantity"
                                                                        style={{ width: 32, height: 32, fontWeight: "bold" }}
                                                                    >+</button>
                                                                    {/* Remove item button */}
                                                                    <button
                                                                        className="btn btn-outline-dark btn-sm"
                                                                        title="Remove item"
                                                                        style={{ width: 32, height: 32, fontWeight: "bold" }}
                                                                        onClick={() => {
                                                                            const updatedCart = cartItem.filter(item => item.id !== v.id);
                                                                            setCartItem(updatedCart);
                                                                            localStorage.setItem('cartItem', JSON.stringify(updatedCart));
                                                                        }}
                                                                    >
                                                                        &times;
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        ))
                                                    ) : (
                                                        <div className="text-center text-muted py-4">Your cart is empty.</div>
                                                    )
                                                }

                                            </div>
                                            <div className="w-100 rounded-3 mt-2 bg-white m-auto p-3">
                                                <h2 className='fw-bold fs-6'>Bill details</h2>
                                                <div className="d-flex justify-content-between p-2">
                                                    <div className='d-flex align-items-center'>
                                                        <BiSolidNotepad className='me-2' />
                                                        <p className="mb-0">Items total</p>
                                                    </div>
                                                    <p className="mb-0">₹{totalAmount}</p>
                                                </div>
                                                <div className='d-flex justify-content-between p-2'>
                                                    <div className='d-flex align-items-center'>
                                                        <RiEBike2Fill className='me-2' />
                                                        <p className="mb-0">Delivery charge</p>
                                                        <IoInformationCircleOutline className='ms-2' />
                                                    </div>
                                                    <p className="mb-0">₹22 Free</p>
                                                </div>
                                                <div className='d-flex justify-content-between p-2'>
                                                    <div className='d-flex align-items-center'>
                                                        <MdShoppingBag className='me-2' />
                                                        <p className="mb-0">Handling charge</p>
                                                        <IoInformationCircleOutline className='ms-2' />
                                                    </div>
                                                    <p className="mb-0">₹2</p>
                                                </div>
                                                <div className='d-flex justify-content-between p-2'>
                                                    <h2 className='fw-bold fs-6 mb-0'>Grand total</h2>
                                                    <p className="mb-0">₹{totalAmount}</p>
                                                </div>
                                            </div>
                                            <div className="w-100 rounded-3 mt-2 bg-white m-auto p-3">
                                                <div className='d-flex align-items-center'>
                                                    <div style={{ width: "20%", height: "20%", marginTop: 10 }}>
                                                        <img src="https://cdn.grofers.com/assets/ui/icons/feeding_india_icon_v6.png" alt="" style={{ width: "100%" }} />
                                                    </div>
                                                    <div className="ms-3 px-2">
                                                        <h2 className='fw-bold fs-6'>Feeding India donation</h2>
                                                        <p className='text-muted small'>Working towards a malnutrition-free India...read more</p>
                                                    </div>
                                                    <p className='mt-3 me-2'>₹1</p>
                                                    <input type="checkbox" className="btn" />
                                                </div>
                                            </div>
                                            <div className="w-100 rounded-3 mt-2 bg-white m-auto p-3">
                                                <div className='ms-3 px-2'>
                                                    <h2 className='fw-bold fs-6'>Feeding India donation</h2>
                                                    <p className='text-muted small'>Your kindness means a lot! 100% of your tip will go directly to your delivery partner.</p>
                                                </div>
                                            </div>
                                            <div className="w-100 rounded-3 mt-2 bg-white m-auto p-3">
                                                <div className='ms-3 px-2'>
                                                    <h2 className='fw-bold fs-6'>Cancellation Policy</h2>
                                                    <p className='text-muted small'>Orders cannot be cancelled once packed for delivery. In case of unexpected delays, a refund will be provided, if applicable.</p>
                                                </div>
                                            </div>
                                            <div className="w-100 rounded-3 mt-2 bg-white m-auto p-3 text-center">
                                                <Link to={'/order-placed'}>
                                                    <Button variant="primary" className="w-100 py-3 fw-bold fs-5">
                                                        Place Order
                                                    </Button>
                                                </Link>

                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </Navbar.Collapse>
                    </Container>
                </Navbar>
            </div >
        </>
    )
}
