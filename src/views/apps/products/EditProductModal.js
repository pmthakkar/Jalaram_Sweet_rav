import { useState, useEffect } from 'react'
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Form,
  FormGroup,
  Label,
  Input
} from 'reactstrap'
import axios from 'axios'

const EditProductModal = ({ isOpen, toggle, product, onUpdated }) => {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    isActive: true
  })

  // repopulate every time modal opens with a new product
  useEffect(() => {
    if (product && isOpen) {
      setFormData({
        name: product.name || '',
        price: product.price || '',
        description: product.description || '',
        isActive: product.isActive ?? true
      })
    }
  }, [product, isOpen])

  const handleChange = e => {
  const { name, value, type, checked } = e.target;
  setFormData(prev => ({
    ...prev,
    [name]: type === 'checkbox'
      ? checked
      : name === 'price'  // check for price explicitly
      ? Number(value)
      : value
  }));
};


  const handleSubmit = async e => {
  e.preventDefault()
  if (!product) return // avoid crash
  try {
    await axios.put(
      `http://localhost:5546/api/admin/products/${product._id}`,
      formData,
      { headers: { 'Content-Type': 'application/json' } }
    )
    onUpdated?.()
    toggle()
  } catch (err) {
    console.error('Error updating product:', err)
  }
}

  

  return (
    <Modal isOpen={isOpen} toggle={toggle}>
      <ModalHeader toggle={toggle}>Edit Product</ModalHeader>
      <Form onSubmit={handleSubmit}>
        <ModalBody>
          <FormGroup>
            <Label for='name'>Name</Label>
            <Input
              id='name'
              name='name'
              value={formData.name}
              onChange={handleChange}
              required
            />
          </FormGroup>
          <FormGroup>
            <Label for='price'>Price</Label>
            <Input
              id='price'
              name='price'
              type='number'
              value={formData.price}
              onChange={handleChange}
              required
            />
          </FormGroup>
          <FormGroup>
            <Label for='description'>Description</Label>
            <Input
              id='description'
              name='description'
              type='textarea'
              value={formData.description}
              onChange={handleChange}
            />
          </FormGroup>
          <FormGroup check>
            <Input
              id='isActive'
              name='isActive'
              type='checkbox'
              checked={formData.isActive}
              onChange={handleChange}
            />
            <Label for='isActive' check>
              Active
            </Label>
          </FormGroup>
        </ModalBody>
        <ModalFooter>
          <Button color='secondary' onClick={toggle}>
            Cancel
          </Button>
          <Button color='primary' type='submit'>
            Save Changes
          </Button>
        </ModalFooter>
      </Form>
    </Modal>
  )
}

export default EditProductModal
