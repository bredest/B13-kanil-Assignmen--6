import React from 'react';
import CartItem from './CartItem';

const Cart = ({ cart, onRemove, onCheckout }) => {
    const total = cart.reduce((sum, item) => sum + item.price, 0);

    if (cart.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-24 h-24 rounded-full bg-gray-50 flex items-center justify-center mb-6">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                    </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-700 mb-2">Your cart is empty</h3>
                <p className="text-gray-400 max-w-sm">Browse our products and add your favorite digital tools to get started!</p>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto bg-white border border-gray-100 rounded-3xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
            {/* Cart Header */}
            <h3 className="text-xl font-bold text-gray-900 mb-6 px-2">
                Your Cart
            </h3>

            {/* Cart Items */}
            <div className="space-y-4 mb-8">
                {cart.map((item) => (
                    <CartItem key={item.id} item={item} onRemove={onRemove} />
                ))}
            </div>

            {/* Total & Checkout */}
            <div className="px-2">
                <div className="flex items-center justify-between mb-6">
                    <span className="text-lg text-gray-500 font-medium">Total:</span>
                    <span className="text-2xl font-extrabold text-gray-900">${total}</span>
                </div>

                <button
                    onClick={onCheckout}
                    className="btn w-full rounded-2xl h-12 min-h-12 bg-[#8b3dff] hover:bg-purple-600 text-white border-none transition-all duration-300 text-sm font-semibold"
                >
                    Proceed To Checkout
                </button>
            </div>
        </div>
    );
};

export default Cart;
