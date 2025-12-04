import { useEffect, useState } from 'react'
import Table from './Table' // your product table component



import '@styles/react/apps/app-users.scss'

const ProductsList = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  

  // Count total, active and inactive products
  const totalProducts = products.length
  const activeProducts = products.filter(p => p.isActive).length
  const inactiveProducts = totalProducts - activeProducts

  return (
    <div className='app-user-list'>
      

      <Table products={products} loading={loading} />
    </div>
  )
}

export default ProductsList
