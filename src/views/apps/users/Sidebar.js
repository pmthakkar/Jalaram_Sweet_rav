// ** React Imports
import { useState } from 'react'

// ** Custom Components
import Sidebar from '@components/sidebar'


// ** Third Party Components
import classnames from 'classnames'
import { useForm, Controller } from 'react-hook-form'

// ** Reactstrap Imports
import { Button, Label, Form, Input } from 'reactstrap'
import axios from "axios";

// ** Store & Actions
import { useDispatch } from 'react-redux'
import { addUser } from './store' // Make sure this action calls your API

// ✅ Default user fields
const defaultValues = {
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  phone: '',
  gender: 'male',
  street: '',
  city: '',
  pincode: ''
}

const SidebarNewUsers = ({ open, toggleSidebar, onAdded }) => {
  const dispatch = useDispatch()

  const {
    control,
    setValue,
    setError,
    handleSubmit,
    formState: { errors }
  } = useForm({ defaultValues })

  // Validation
  const checkIsValid = data => {
    return (
      data.firstName &&
      data.lastName &&
      data.email &&
      data.password &&
      data.phone &&
      data.gender &&
      data.street &&
      data.city &&
      data.pincode
    )
  }

  const onSubmit = async formValues => {
    if (checkIsValid(formValues)) {
      try {
        await dispatch(addUser(formValues)).unwrap();

        toggleSidebar();
        // Notify parent that a user was added
        onAdded?.(true);
      } catch (err) {
        // Backend duplicate email check
        if (err?.response?.data?.message === "User already exists with this email.") {
          setError("email", {
            type: "manual",
            message: "This email is already registered"
          });
        } else {
          console.error("Add user failed:", err);
        }
      }
    } else {
      for (const key in formValues) {
        if (!formValues[key]) {
          setError(key, { type: 'manual', message: `${key} is required` });
        }
      }
    }
  };



  // Reset form when sidebar closes
  const handleSidebarClosed = () => {
    for (const key in defaultValues) {
      setValue(key, defaultValues[key])
    }
  }

  return (
    <Sidebar
      size='lg'
      open={open}
      title='New User'
      headerClassName='mb-1'
      contentClassName='pt-0'
      toggleSidebar={toggleSidebar}
      onClosed={handleSidebarClosed}
    >
      <Form onSubmit={handleSubmit(onSubmit)}>
        {/* First Name */}
        <div className='mb-1'>
          <Label className='form-label' for='firstName'>
            First Name <span className='text-danger'>*</span>
          </Label>
          <Controller
            name='firstName'
            control={control}
            render={({ field }) => (
              <Input id='firstName' placeholder='John' invalid={errors.firstName && true} {...field} />
            )}
          />
        </div>

        {/* Last Name */}
        <div className='mb-1'>
          <Label className='form-label' for='lastName'>
            Last Name <span className='text-danger'>*</span>
          </Label>
          <Controller
            name='lastName'
            control={control}
            render={({ field }) => (
              <Input id='lastName' placeholder='Doe' invalid={errors.lastName && true} {...field} />
            )}
          />
        </div>

       {/* Email
<div className='mb-1'>
  <Label className='form-label' for='email'>
    Email <span className='text-danger'>*</span>
  </Label> */}
{/* Email */}
<div className='mb-1'>
  <Label className='form-label' for='email'>
    Email <span className='text-danger'>*</span>
  </Label>
  <Controller
    name='email'
    control={control}
    rules={{
      required: 'Email is required',
      pattern: {
        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        message: 'Invalid email address'
      },
      validate: async (value) => {
        try {
          const res = await axios.get(`http://localhost:5546/api/admin/users/check-email/${value}`)
          // ✅ Available
          return true
        } catch (err) {
          // ❌ Already exists
          if (err.response?.status === 400) {
            return 'This email is already registered'
          }
          return 'Error checking email'
        }
      }
    }}
    render={({ field }) => (
      <Input
        id='email'
        type='email'
        placeholder='john@example.com'
        invalid={!!errors.email}
        {...field}
      />
    )}
  />
  {errors.email && <small className="text-danger">{errors.email.message}</small>}
</div>


        {/* Password */}
        <div className='mb-1'>
          <Label className='form-label' for='password'>
            Password <span className='text-danger'>*</span>
          </Label>
          <Controller
            name='password'
            control={control}
            render={({ field }) => (
              <Input
                id='password'
                type='password'
                placeholder='Enter password'
                invalid={errors.password && true}
                {...field}
              />
            )}
          />
        </div>

        {/* Phone */}
        <div className='mb-1'>
          <Label className='form-label' for='phone'>
            Phone <span className='text-danger'>*</span>
          </Label>
          <Controller
            name='phone'
            control={control}
            render={({ field }) => (
              <Input id='phone' placeholder='1234567890' invalid={errors.phone && true} {...field} />
            )}
          />
        </div>

        {/* Gender */}
        <div className='mb-1'>
          <Label className='form-label' for='gender'>
            Gender <span className='text-danger'>*</span>
          </Label>
          <Controller
            name='gender'
            control={control}
            render={({ field }) => (
              <Input type='select' id='gender' {...field} className={classnames({ 'is-invalid': errors.gender })}>
                <option value='male'>Male</option>
                <option value='female'>Female</option>
                <option value='other'>Other</option>
              </Input>
            )}
          />
        </div>

        {/* Street */}
        <div className='mb-1'>
          <Label className='form-label' for='street'>
            Street <span className='text-danger'>*</span>
          </Label>
          <Controller
            name='street'
            control={control}
            render={({ field }) => (
              <Input id='street' placeholder='123 Main St' invalid={errors.street && true} {...field} />
            )}
          />
        </div>

        {/* City */}
        <div className='mb-1'>
          <Label className='form-label' for='city'>
            City <span className='text-danger'>*</span>
          </Label>
          <Controller
            name='city'
            control={control}
            render={({ field }) => (
              <Input id='city' placeholder='New York' invalid={errors.city && true} {...field} />
            )}
          />
        </div>

        {/* Pincode */}
        <div className='mb-1'>
          <Label className='form-label' for='pincode'>
            Pincode <span className='text-danger'>*</span>
          </Label>
          <Controller
            name='pincode'
            control={control}
            render={({ field }) => (
              <Input id='pincode' placeholder='10001' invalid={errors.pincode && true} {...field} />
            )}
          />
        </div>

        <Button type='submit' className='me-1' color='primary'>
          Submit
        </Button>
        <Button type='reset' color='secondary' outline onClick={toggleSidebar}>
          Cancel
        </Button>
      </Form>
    </Sidebar>
  )
}

export default SidebarNewUsers
