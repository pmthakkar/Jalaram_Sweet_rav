import { useEffect, useState } from 'react'
import Avatar from '@components/avatar'
import { Table, Card, Spinner } from 'reactstrap'
import { TrendingUp, TrendingDown, Package } from 'react-feather'
import axios from 'axios'

const CompanyTable = () => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProductRevenue = async () => {
      try {
        const res = await axios.get('http://localhost:5546/api/order/product-stats')
        setData(res.data.products)
      } catch (err) {
        console.error('Error fetching product stats:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchProductRevenue()
  }, [])

  if (loading) {
    return (
      <Card className='p-3 text-center'>
        <Spinner color='primary' /> Loading product revenue...
      </Card>
    )
  }

  return (
    <Card className='card-company-table'>
      <Table responsive hover>
        <thead>
          <tr>
            <th>Product</th>
            <th>Orders</th>
            <th>Revenue</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((prod, index) => {
            const isTrendingUp = index < 3 // top 3 are trending up, example logic
            return (
              <tr key={index}>
                <td>
                  <div className='d-flex align-items-center'>
                    <Avatar color='light-primary' icon={<Package size={18} />} className='me-1' />
                    <span className='fw-bolder'>{prod._id}</span>
                  </div>
                </td>
                <td>{prod.totalOrders}</td>
                <td>₹{prod.totalRevenue.toLocaleString('en-IN')}</td>
                <td>
                  {isTrendingUp ? (
                    <TrendingUp size={16} className='text-success' />
                  ) : (
                    <TrendingDown size={16} className='text-danger' />
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </Table>
    </Card>
  )
}

export default CompanyTable
