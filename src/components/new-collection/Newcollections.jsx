import React from 'react'
import './Newcollections.css'
import new_collection from "../asset/new_collections"
import { Item } from '../item-props/Item'

export default function Newcollections() {
    return (
        <div className='Newcollections'>
            <h1 className='heading_nc'>NEW COLLECTIONS <hr /></h1>

            <div className="collections">
            {new_collection.map((item, i) => {
                        return <Item key={1} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price} />
                    }
                    )} 
            </div>

        </div>
    )
}