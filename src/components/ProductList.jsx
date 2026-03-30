import React from 'react';
import ProductCard from './ProductCard';

const ProductList = ({ products, onAddToCart, cart }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={onAddToCart}
                    isInCart={cart.some((item) => item.id === product.id)}
                />
            ))}
        </div>
    );
};

export default ProductList;
