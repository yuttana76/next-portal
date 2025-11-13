import { getProducts } from '@/lib/utils';
import { ProductType } from '@/types';
import React from 'react'

const TempProd = async () => {

        const products = await getProducts();
    
  return (
         <div>
            {
            products.map((item: ProductType) => (

                // console.log(item)
                <div key={item.id}>{item.name}</div>

            ))
            }
        </div>
  )
}

export default TempProd