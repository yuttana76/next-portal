import { getProducts } from '@/lib/utils'
// import TempProd from '@/components/TempProd_Server'
import React, { Suspense } from 'react'
import TempProd_client from '@/components/TempProd_Client';
import { ProductType } from '@/types';
// import Posts from '@/components/TempProd_Client';

const page = async () => {

    // const productPromise = await getProducts();
    const productPromise = [] as ProductType[];

    console.log(productPromise);
    
  return (
    <div>
        <h1>Hello</h1>
       
        <Suspense fallback={<div>Loading products...</div>}>
            {/* <TempProd /> */}
            <div>
            {
            productPromise.map((item: ProductType) => (
                <TempProd_client key={item.id} product={item} />

            ))
            }
        </div>
        </Suspense>
 
    </div>


  )
}

export default page