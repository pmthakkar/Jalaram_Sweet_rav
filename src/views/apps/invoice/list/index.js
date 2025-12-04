// ** React Imports
import { useEffect, useState } from 'react'
import DataTable from 'react-data-table-component'
import { Card, CardBody, Spinner } from 'reactstrap'

// ** Import Columns
import { columns } from './columns'

const OrdersList = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch('http://localhost:5546/api/order/all')
        const data = await res.json()

        // If backend sends orders array
        if (data && Array.isArray(data.orders)) {
          setOrders(data.orders)
        } else if (Array.isArray(data)) {
          // If backend directly sends array
          setOrders(data)
        } else {
          console.error('Unexpected data structure:', data)
        }
      } catch (error) {
        console.error('Error fetching orders:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
  }, [])

  return (
    <Card className="app-order-list">
      <CardBody>
        <h2 className="mb-2">All Orders</h2>

        {loading ? (
          <div className="text-center py-5">
            <Spinner color="primary" />
            <p className="mt-1 mb-0">Loading orders...</p>
          </div>
        ) : (
          <DataTable
            noHeader
            pagination
            data={orders}
            columns={columns}
            highlightOnHover
            className="react-dataTable"
            paginationRowsPerPageOptions={[5, 10, 25, 50]}
          />
        )}
      </CardBody>
    </Card>
  )
}

export default OrdersList
