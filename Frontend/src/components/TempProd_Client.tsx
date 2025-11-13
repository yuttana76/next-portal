'use client'

import { ProductType } from '@/types'
import React from 'react'

const TempProd_Client = ({product}:{product:ProductType}) => {
  return (
    <div>TempProd_Client :{product.name}</div>
  )
}

export default TempProd_Client