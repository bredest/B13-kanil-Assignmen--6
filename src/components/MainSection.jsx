import React from 'react';
import ProductList from './ProductList';
import Cart from './Cart';

const MainSection = ({ activeTab, setActiveTab, products, cart, onAddToCart, onRemove, onCheckout }) => {
    return (
        <section id="products" className="py-20 bg-white">
            <div className="container mx-auto px-4">
                {/* Section Header */}
                <div className="text-center mb-10">
                    <h2 className="text-3xl md:text-[40px] font-extrabold text-gray-900 mb-4">
                        Premium Digital Tools
                    </h2>
                    <p className="text-gray-500 max-w-2xl mx-auto text-sm">
                        Choose from our curated collection of premium digital products designed<br />
                        to boost your productivity and creativity.
                    </p>
                </div>

                {/* Toggle Buttons */}
                <div className="flex justify-center mb-16">
                    <div className="flex items-center bg-white border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.04)] p-1 rounded-full">
                        <button
                            onClick={() => setActiveTab('products')}
                            className={`rounded-full px-8 py-2.5 text-[15px] font-bold transition-all duration-300 ${activeTab === 'products'
                                ? 'bg-[#8b3dff] text-white shadow-md'
                                : 'bg-transparent text-gray-600 hover:text-gray-900'
                                }`}
                        >
                            Products
                        </button>
                        <button
                            onClick={() => setActiveTab('cart')}
                            className={`rounded-full px-8 py-2.5 text-[15px] font-bold transition-all duration-300 ${activeTab === 'cart'
                                ? 'bg-[#8b3dff] text-white shadow-md'
                                : 'bg-transparent text-gray-600 hover:text-gray-900'
                                }`}
                        >
                            Cart ({cart.length})
                        </button>
                    </div>
                </div>

                {/* Content */}
                {activeTab === 'products' ? (
                    <ProductList products={products} onAddToCart={onAddToCart} cart={cart} />
                ) : (
                    <Cart cart={cart} onRemove={onRemove} onCheckout={onCheckout} />
                )}
            </div>
        </section>
    );
};

export default MainSection;
