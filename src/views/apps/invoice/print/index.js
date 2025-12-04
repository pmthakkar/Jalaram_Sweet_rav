// ** React Imports
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Row, Col, Table } from 'reactstrap'
import '@styles/base/pages/app-invoice-print.scss'
import logo from '@src/assets/images/logo/logo.svg'

const Print = () => {
  const { id } = useParams()
  const [order, setOrder] = useState(null)

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await fetch(`http://localhost:5546/api/order/${id}`)
        const data = await res.json()
        setOrder(data.order)
      } catch (err) {
        console.error('Error fetching order:', err)
      } finally {
        setTimeout(() => window.print(), 200)
      }
    }
    fetchOrder()
  }, [id])

  if (!order) return <p className='text-center mt-2'>Loading order...</p>
  const user = order.userId || {}

  return (
    <div className='invoice-print p-3'>
      <div className='d-flex justify-content-between flex-md-row flex-column pb-2'>
        <div>
          <div className='d-flex align-items-center mb-1'>
            <img src={logo} alt='logo' style={{ width: '60px', marginRight: '10px' }} />
            <h3 className='text-primary fw-bold m-0'>Jalaram Sweet Rav</h3>
          </div>
          <p className='card-text mb-25'>Jalaram Sweet</p>
          <p className='card-text mb-25'>Near BOI, Rav Moti, Rapar-370165</p>
          <p className='card-text mb-0'>+91 98259 47527, +91 78745 86314</p>
        </div>

        <div className='mt-md-0 mt-2 text-end'>
          <h4 className='fw-bold mb-1'>INVOICE #{order.orderId}</h4>
          <div className='invoice-date-wrapper mb-50'>
            <span className='invoice-date-title'>Date Issued:</span>{' '}
            <span className='fw-bold'>
              {order.orderDate ? new Date(order.orderDate).toLocaleDateString() : '—'}
            </span>
          </div>
          <div>
            <span className='invoice-date-title'>Status:</span>{' '}
            <span className='text-capitalize fw-bold'>{order.status}</span>
          </div>
        </div>
      </div>

      <hr className='my-2' />

      {/* Customer Info */}
      <Row className='pb-2'>
        <Col sm='6'>
          <h6 className='mb-1'>Invoice To:</h6>
          <p className='mb-25 fw-bold'>
            {user.firstName || '—'} {user.lastName || ''}
          </p>
          <p className='mb-25'>{user.street || '—'}</p>
          <p className='mb-25'>
            {user.city || '—'} - {user.pincode || '—'}
          </p>
          <p className='mb-25'>{user.phone || '—'}</p>
          <p className='mb-0'>{user.email || '—'}</p>
        </Col>

        <Col sm='6' className='mt-sm-0 mt-2'>
          <h6 className='mb-1'>Payment Details:</h6>
          <table>
            <tbody>
              <tr>
                <td className='pe-1'>Total Amount:</td>
                <td><strong>₹{order.totalAmount}</strong></td>
              </tr>
              <tr>
                <td className='pe-1'>Payment ID:</td>
                <td>{order.paymentId || '—'}</td>
              </tr>
              <tr>
                <td className='pe-1'>Payment Status:</td>
                <td className='text-capitalize'>{order.status}</td>
              </tr>
            </tbody>
          </table>
        </Col>
      </Row>

      {/* Items */}
      <Table responsive bordered className="mt-1">
  <thead className="table-light">
    <tr>
      <th>Product</th>
      <th>Quantity</th>
      <th>Price</th>
      <th>Total</th>
    </tr>
  </thead>
  <tbody>
    {order.items?.length > 0 ? (
      <>
        {order.items.map((item, i) => (
          <tr key={i}>
            <td>{item.name || item.productId?.name || '—'}</td>
            <td>{item.quantity}</td>
            <td>₹{item.price}</td>
            <td className="fw-bold">₹{item.quantity * item.price}</td>
          </tr>
        ))}

        {/* Subtotal Row */}
        <tr>
          <td colSpan="3" className="text-end fw-bolder fs-5 border-top">
            Subtotal
          </td>
          <td className="fw-bolder fs-5 border-top text-primary">
            ₹{order.totalAmount}
          </td>
        </tr>
      </>
    ) : (
      <tr>
        <td colSpan="4" className="text-center text-muted">No items found.</td>
      </tr>
    )}
  </tbody>
</Table>


      <hr className='my-2' />

      {/* Footer Note */}
      <Row>
        <Col sm='12'>
          <span className='fw-bold'>Note:</span>{' '}
          <span>Thank you for shopping with Jalaram Sweet!</span>
        </Col>
      </Row>
    </div>
  )
}

export default Print
