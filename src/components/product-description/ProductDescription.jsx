import React from 'react'
import "./ProductDescription.css"

export default function ProductDescription() {
    return (
        <div className='description'>
            <div className="description-tabs">
                <div className="description-section">Description</div>
                <div className="description-section reviews">Reviews (120)</div>
            </div>
            <div className="description-details">
                <p>An e-commerce website is a platform that facilitates buying and selling goods or services over the internet.  It's essentially a virtual marketplace where businesses (or individuals) can set up shop and customers can browse and purchase products from the comfort of their own homes or anywhere with an internet connection.</p>
                <p>
                    E-commerce for clothing is a significant and rapidly growing sector of online retail.  It involves buying and selling apparel, footwear, and accessories through online platforms.
                </p>
            </div>
        </div>
    )
}
