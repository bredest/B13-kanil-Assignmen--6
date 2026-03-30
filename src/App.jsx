import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Navbar from './components/Navbar';
import Banner from './components/Banner';
import Stats from './components/Stats';
import MainSection from './components/MainSection';
import Steps from './components/Steps';
import Pricing from './components/Pricing';
import CTA from './components/CTA';
import Footer from './components/Footer';

import products from './data/products.json';

function App() {
    const [cart, setCart] = useState([]);
    const [activeTab, setActiveTab] = useState('products');

    const addToCart = (product) => {
        if (cart.find((item) => item.id === product.id)) {
            toast.warn(`"${product.name}" is already in your cart!`, {
                position: 'top-right',
                autoClose: 2000,
            });
            return;
        }
        setCart((prev) => [...prev, product]);
        toast.success(`"${product.name}" added to cart!`, {
            position: 'top-right',
            autoClose: 2000,
        });
    };

    const removeFromCart = (id) => {
        const item = cart.find((item) => item.id === id);
        setCart((prev) => prev.filter((item) => item.id !== id));
        toast.info(`"${item?.name}" removed from cart.`, {
            position: 'top-right',
            autoClose: 2000,
        });
    };

    const checkout = () => {
        if (cart.length === 0) {
            toast.warn('Your cart is empty!', {
                position: 'top-right',
                autoClose: 2000,
            });
            return;
        }
        setCart([]);
        toast.success('🎉 Checkout successful! Thank you for your purchase.', {
            position: 'top-right',
            autoClose: 3000,
        });
    };

    return (
        <div className="min-h-screen bg-base-100">
            <ToastContainer />
            <Navbar
                cartCount={cart.length}
                onCartClick={() => {
                    setActiveTab('cart');
                    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
                }}
            />
            <Banner />
            <Stats />
            <MainSection
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                products={products}
                cart={cart}
                onAddToCart={addToCart}
                onRemove={removeFromCart}
                onCheckout={checkout}
            />
            <Steps />
            <Pricing />
            <CTA />
            <Footer />
        </div>
    );
}

export default App;
