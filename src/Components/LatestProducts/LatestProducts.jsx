import React, { use } from 'react';
import ProductCard from '../ProductCard/ProductCard';

const LatestProducts = ({latestProductsPromise}) => {
    const products = use(latestProductsPromise);
    console.log(products)
    return (
        <div>
            <h1 className='text-7xl'>Recent <span className='text-primary'>Products</span></h1>
            <div className='grid grid-cols-1 sm:grid-cols2 md:grid-cols-3 gap-4'>
                {
                    products.map(product => <ProductCard key={product._id} product={product}></ProductCard>)
                }
            </div>
        </div>
    );
};

export default LatestProducts;