// ** React Imports
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

// ** Components
import PreviewCard from './PreviewCard'
import PreviewActions from './PreviewActions' // 👈 Import added

// ** Reactstrap Imports
import { Spinner, Row, Col } from 'reactstrap'

const OrderPreview = () => {
  const { id } = useParams() // get :id from route
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)

  // ** Sidebar states (for Send and Add Payment)
  const [sendSidebarOpen, setSendSidebarOpen] = useState(false)
  const [addPaymentOpen, setAddPaymentOpen] = useState(false)

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await fetch(`http://localhost:5546/api/order/${id}`)
        const data = await res.json()
        setOrder(data.order)
      } catch (err) {
        console.error('Failed to fetch order', err)
      } finally {
        setLoading(false)
      }
    }

    fetchOrder()
  }, [id])

  if (loading) {
    return (
      <div className="text-center my-3">
        <Spinner color="primary" /> <p>Loading Order Details...</p>
      </div>
    )
  }

  if (!order) {
    return <p className="text-center text-danger my-3">Order not found</p>
  }

  return (
    <div className="invoice-preview-wrapper">
      <Row>
        {/* 🧾 Order Details Section */}
        <Col xl="9" md="8" sm="12">
          <PreviewCard order={order} />
        </Col>

        {/* ⚙️ Actions Section */}
        <Col xl="3" md="4" sm="12">
          <PreviewActions
            id={order._id}
            setSendSidebarOpen={setSendSidebarOpen}
            setAddPaymentOpen={setAddPaymentOpen}
          />
        </Col>
      </Row>
    </div>
  )
}

export default OrderPreview
