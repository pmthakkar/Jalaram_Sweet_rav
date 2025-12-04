// ** React Imports
import { Card, CardBody, CardText, Row, Col, Table } from 'reactstrap'
import logo from '@src/assets/images/logo/logo.svg'
import '@styles/react/apps/app-invoice.scss'

const PreviewCard = ({ order }) => {
  if (!order) return null
  const user = order.userId || {}

  return (
    <Card className="invoice-preview-card">
      <CardBody className="invoice-padding pb-0">
        <div className="d-flex justify-content-between flex-md-row flex-column invoice-spacing mt-0">
          {/* Static Business Info */}
          <div>
            <div className="d-flex align-items-center mb-1">
              <img src={logo} alt="logo" style={{ width: '60px', marginRight: '10px' }} />
              <h3 className="text-primary m-0">Jalaram Sweet Rav</h3>
            </div>
            <CardText className="mb-25">Jalaram Sweet</CardText>
            <CardText className="mb-25">Near BOI, Rav Moti, Rapar-370165</CardText>
            <CardText className="mb-0">+91 98259 47527, +91 78745 86314</CardText>
          </div>

          {/* Invoice Info */}
          <div className="mt-md-0 mt-2 text-end">
            <h4 className="invoice-title">
              Invoice <span className="invoice-number">#{order.orderId}</span>
            </h4>
            <div className="invoice-date-wrapper">
              <p className="invoice-date-title">Date Issued:</p>
              <p className="invoice-date">
                {order.orderDate ? new Date(order.orderDate).toLocaleDateString() : '—'}
              </p>
            </div>
          </div>
        </div>
      </CardBody>

      <hr className="invoice-spacing" />

      {/* Customer Info */}
      <CardBody className="invoice-padding pt-0">
        <Row className="invoice-spacing">
          <Col xl="8" className="p-0">
            <h6 className="mb-2">Invoice To:</h6>
            <h6 className="mb-25">{user.firstName || '—'} {user.lastName || ''}</h6>
            <CardText className="mb-25">{user.street || '—'}</CardText>
            <CardText className="mb-25">{user.city || '—'}-{user.pincode || '—'}</CardText>
            <CardText className="mb-25">{user.phone || '—'}</CardText>
            <CardText className="mb-0">{user.email || '—'}</CardText>
          </Col>

          {/* Payment Info */}
          <Col xl="4" className="p-0 mt-xl-0 mt-2">
            <h6 className="mb-2">Payment Details:</h6>
            <table>
              <tbody>
                <tr>
                  <td className="pe-1">Total Amount:</td>
                  <td><span className="fw-bold">₹{order.totalAmount}</span></td>
                </tr>
                <tr>
                  <td className="pe-1">Payment ID:</td>
                  <td>{order.paymentId || '—'}</td>
                </tr>
                <tr>
                  <td className="pe-1">Status:</td>
                  <td className="text-capitalize">{order.status}</td>
                </tr>
              </tbody>
            </table>
          </Col>
        </Row>
      </CardBody>

      {/* Items Table */}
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
          <td className="fw-bolder fs-5 border-top">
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


    </Card>
  )
}

export default PreviewCard
