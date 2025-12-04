// ** React Imports
import { Link } from 'react-router-dom'

// ** Reactstrap Imports
import { Card, CardBody, Button, Input } from 'reactstrap'

const AddActions = ({ id, setSendSidebarOpen, setAddPaymentOpen }) => {
  return (
    <Card className="invoice-action-wrapper">
      <CardBody>
        <Button color="primary" block className="mb-75" onClick={() => setSendSidebarOpen(true)}>
          Send Invoice
        </Button>

        <Button color="secondary" block outline className="mb-75">
          Download
        </Button>

        <Button
          color="secondary"
          tag={Link}
          to={id ? `/apps/invoice/print/${id}` : '#'}
          target="_blank"
          block
          outline
          className="mb-75"
        >
          Print
        </Button>

        <Button
          tag={Link}
          to={id ? `/apps/invoice/edit/${id}` : '#'}
          color="secondary"
          block
          outline
          className="mb-75"
        >
          Edit
        </Button>
      </CardBody>

      <div className="mt-2 px-2">
        <p className="mb-50 fw-bold">Payment Method:</p>
        <Input type="select" id="payment-method">
          <option>Debit Card</option>
          <option>Credit Card</option>
          <option>UPI</option>
          <option>Internet Banking</option>
        </Input>
      </div>
    </Card>
  )
}

export default AddActions
