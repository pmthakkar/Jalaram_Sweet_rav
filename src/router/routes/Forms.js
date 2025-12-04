import { lazy } from 'react'

const Wizard = lazy(() => import('../../views/forms/wizard'))


const FormRepeater = lazy(() => import('../../views/forms/form-repeater'))



const FormRoutes = [
 
  
  {
    element: <Wizard />,
    path: '/forms/wizard'
  },
  
  {
    element: <FormRepeater />,
    path: '/forms/form-repeater'
  }
]

export default FormRoutes
