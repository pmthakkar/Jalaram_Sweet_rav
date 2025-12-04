// ** React Import
import { useState } from 'react'

// ** Custom Components
import Sidebar from '@components/sidebar'

// ** Third Party Components
import classnames from 'classnames'
import { useForm, Controller } from 'react-hook-form'

// ** Reactstrap Imports
import { Button, Label, Form, Input } from 'reactstrap'

// ** Store & Actions
import { useDispatch } from 'react-redux'
import { addProduct } from './store'

// ✅ Default product fields
const defaultValues = {
  name: '',
  price: '',
  image: null, // file object now
  description: '',
  isActive: true
}


const SidebarNewProducts = ({ open, toggleSidebar, onAdded }) => {
  const [data, setData] = useState(null)
  const dispatch = useDispatch()

  const {
    control,
    setValue,
    setError,
    handleSubmit,
    formState: { errors }
  } = useForm({ defaultValues })

  const checkIsValid = data => {
    return (
      data.name &&
      data.price &&
      data.image && // file required
      data.description
    )
  }

  const onSubmit = formValues => {
    if (checkIsValid(formValues)) {
      const fd = new FormData()
      fd.append('name', formValues.name)
      fd.append('price', formValues.price)
      fd.append('description', formValues.description)
      fd.append('image', formValues.image)
      fd.append('isActive', formValues.isActive === true || formValues.isActive === 'true')

      dispatch(addProduct(fd)).then(() => {
        toggleSidebar() // close sidebar
        if (onAdded) onAdded() // call parent to refresh table
      })
    } else {
      for (const key in formValues) {
        if (!formValues[key] && key !== 'isActive') {
          setError(key, { type: 'manual' })
        }
      }
    }
  }
  const handleSidebarClosed = () => {
    for (const key in defaultValues) {
      setValue(key, defaultValues[key])
    }
  }

  return (
    <Sidebar
      size='lg'
      open={open}
      title='New Product'
      headerClassName='mb-1'
      contentClassName='pt-0'
      toggleSidebar={toggleSidebar}
      onClosed={handleSidebarClosed}
    >
      <Form onSubmit={handleSubmit(onSubmit)}>
        {/* Name */}
        <div className='mb-1'>
          <Label className='form-label' for='productName'>
            Product Name <span className='text-danger'>*</span>
          </Label>
          <Controller
            name='name'
            control={control}
            render={({ field }) => (
              <Input
                id='productName'
                placeholder='e.g. Malai Penda'
                invalid={errors.name && true}
                {...field}
              />
            )}
          />
        </div>

        {/* Price */}
        <div className='mb-1'>
          <Label className='form-label' for='productPrice'>
            Price <span className='text-danger'>*</span>
          </Label>
          <Controller
            name='price'
            control={control}
            render={({ field }) => (
              <Input
                id='productPrice'
                placeholder='₹360'
                invalid={errors.price && true}
                {...field}
              />
            )}
          />
        </div>

        {/* Image upload */}
        <div className='mb-1'>
          <Label className='form-label' for='productImage'>
            Product Image <span className='text-danger'>*</span>
          </Label>
          <Controller
  name='image'
  control={control}
  render={({ field: { onChange } }) => (
    <Input
      id='productImage'
      type='file'
      accept='image/*'
      onChange={e => onChange(e.target.files[0])}
    />
  )}
/>

          
        </div>

        {/* Description */}
        <div className='mb-1'>
          <Label className='form-label' for='productDescription'>
            Description <span className='text-danger'>*</span>
          </Label>
          <Controller
            name='description'
            control={control}
            render={({ field }) => (
              <Input
                type='textarea'
                rows='3'
                id='productDescription'
                placeholder='Short description about product'
                invalid={errors.description && true}
                {...field}
              />
            )}
          />
        </div>

        {/* Active status */}
        <div className='mb-1'>
          <Label className='form-label' for='isActive'>
            Active Status
          </Label>
          <Controller
            name='isActive'
            control={control}
            render={({ field }) => (
              <Input
                type='select'
                id='isActive'
                {...field}
                className={classnames({ 'is-invalid': errors.isActive })}
              >
                <option value={true}>Active</option>
                <option value={false}>Inactive</option>
              </Input>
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

export default SidebarNewProducts
