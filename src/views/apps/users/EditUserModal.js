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

const EditUserModal = ({ isOpen, toggle, user, onUpdated }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    gender: 'male',
    street: '',
    city: '',
    pincode: ''
  })

  // Repopulate form when modal opens with new user data
  useEffect(() => {
    if (user && isOpen) {
      setFormData({
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        email: user.email || '',
        phone: user.phone || '',
        gender: user.gender || 'male',
        street: user.street || '',
        city: user.city || '',
        pincode: user.pincode || ''
      })
    }
  }, [user, isOpen])

  const handleChange = e => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async e => {
    e.preventDefault()
    if (!user) return
    try {
      await axios.put(
        `http://localhost:5546/api/admin/users/${user._id}`,
        formData,
        { headers: { 'Content-Type': 'application/json' } }
      )
      onUpdated?.()
      toggle()
    } catch (err) {
      console.error('Error updating user:', err)
    }
  }

  return (
    <Modal isOpen={isOpen} toggle={toggle}>
      <ModalHeader toggle={toggle}>Edit User</ModalHeader>
      <Form onSubmit={handleSubmit}>
        <ModalBody>
          <FormGroup>
            <Label for='firstName'>First Name</Label>
            <Input
              id='firstName'
              name='firstName'
              value={formData.firstName}
              onChange={handleChange}
              required
            />
          </FormGroup>
          <FormGroup>
            <Label for='lastName'>Last Name</Label>
            <Input
              id='lastName'
              name='lastName'
              value={formData.lastName}
              onChange={handleChange}
              required
            />
          </FormGroup>
          <FormGroup>
            <Label for='email'>Email</Label>
            <Input
              id='email'
              name='email'
              type='email'
              value={formData.email}
              onChange={handleChange}
              required
            />
          </FormGroup>
          <FormGroup>
            <Label for='phone'>Phone</Label>
            <Input
              id='phone'
              name='phone'
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </FormGroup>
          
          <FormGroup>
            <Label for='street'>Street</Label>
            <Input
              id='street'
              name='street'
              value={formData.street}
              onChange={handleChange}
              required
            />
          </FormGroup>
          <FormGroup>
            <Label for='city'>City</Label>
            <Input
              id='city'
              name='city'
              value={formData.city}
              onChange={handleChange}
              required
            />
          </FormGroup>
          <FormGroup>
            <Label for='pincode'>Pincode</Label>
            <Input
              id='pincode'
              name='pincode'
              value={formData.pincode}
              onChange={handleChange}
              required
            />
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

export default EditUserModal
