// ** React Imports
import { useState, useEffect, Fragment } from 'react'

// ** Third Party
import Flatpickr from 'react-flatpickr'
import { Plus, X, Hash } from 'react-feather'
import { Row, Col, Card, CardBody, CardText, Label, Input, Button, InputGroup, InputGroupText, Table } from 'reactstrap'
import axios from 'axios'

// ** Styles
import '@styles/react/libs/flatpickr/flatpickr.scss'
import '@styles/base/pages/app-invoice.scss'

const AddCard = ({ invoice }) => {
  const [invoiceNumber, setInvoiceNumber] = useState(invoice?.invoiceNumber || null)
  const [picker, setPicker] = useState(new Date())
  const [items, setItems] = useState(invoice?.items || [{ name: '', price: 0, quantity: 1 }])
  const [note, setNote] = useState(invoice?.note || '')

  // ** Auto-generate invoice number
  useEffect(() => {
    if (!invoice) {
      axios.get('/apps/invoice/invoices').then(res => {
        const last = Math.max(...res.data.allData.map(i => i.id))
        setInvoiceNumber(last + 1)
      })
    }
  }, [invoice])

  // ** Add or remove items
  const addItem = () => setItems([...items, { name: '', price: 0, quantity: 1 }])
  const removeItem = i => setItems(items.filter((_, index) => index !== i))

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0)

  return (
    <Card className="invoice-preview-card">
      <CardBody className="invoice-padding pb-0">
        <div className="d-flex justify-content-between flex-md-row flex-column invoice-spacing mt-0">
          <div>
            <h3 className="text-primary mb-25">Jalaram Sweet Rav</h3>
            <p className="card-text mb-25">Near BOI, Rav Moti, Rapar-370165</p>
            <p className="card-text mb-0">+91 98259 47527, +91 78745 86314</p>
          </div>

          <div className="invoice-number-date mt-md-0 mt-2">
            <div className="d-flex align-items-center mb-1">
              <h4 className="invoice-title">Invoice</h4>
              <InputGroup className="input-group-merge ms-1">
                <InputGroupText>
                  <Hash size={15} />
                </InputGroupText>
                <Input type="number" value={invoiceNumber || 0} disabled />
              </InputGroup>
            </div>
            <div className="d-flex align-items-center">
              <span className="me-1">Date:</span>
              <Flatpickr
                value={picker}
                onChange={date => setPicker(date)}
                className="form-control invoice-edit-input date-picker"
              />
            </div>
          </div>
        </div>
      </CardBody>

      <hr className="invoice-spacing" />

      {/* Items Table */}
      <CardBody className="invoice-padding">
        <Table responsive bordered>
          <thead className="table-light">
            <tr>
              <th>Item</th>
              <th>Cost</th>
              <th>Qty</th>
              <th>Total</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, i) => (
              <tr key={i}>
                <td>
                  <Input
                    type="text"
                    value={item.name}
                    onChange={e =>
                      setItems(
                        items.map((obj, idx) =>
                          idx === i ? { ...obj, name: e.target.value } : obj
                        )
                      )
                    }
                    placeholder="Item name"
                  />
                </td>
                <td>
                  <Input
                    type="number"
                    value={item.price}
                    onChange={e =>
                      setItems(
                        items.map((obj, idx) =>
                          idx === i ? { ...obj, price: +e.target.value } : obj
                        )
                      )
                    }
                  />
                </td>
                <td>
                  <Input
                    type="number"
                    value={item.quantity}
                    onChange={e =>
                      setItems(
                        items.map((obj, idx) =>
                          idx === i ? { ...obj, quantity: +e.target.value } : obj
                        )
                      )
                    }
                  />
                </td>
                <td className="fw-bold">₹{item.price * item.quantity}</td>
                <td>
                  <X size={16} className="cursor-pointer" onClick={() => removeItem(i)} />
                </td>
              </tr>
            ))}
          </tbody>
        </Table>

        <Button color="primary" size="sm" onClick={addItem}>
          <Plus size={14} className="me-25" /> Add Item
        </Button>
      </CardBody>

      {/* Totals */}
      <CardBody className="invoice-padding">
        <Row>
          <Col className="text-end">
            <h5>Subtotal: ₹{subtotal}</h5>
            <h5>Total: ₹{subtotal}</h5>
          </Col>
        </Row>
      </CardBody>

      {/* Note */}
      <CardBody className="invoice-padding">
        <Label for="note" className="fw-bold">Note:</Label>
        <Input
          type="textarea"
          id="note"
          rows="2"
          value={note}
          onChange={e => setNote(e.target.value)}
          placeholder="Add invoice note..."
        />
      </CardBody>
    </Card>
  )
}

export default AddCard
