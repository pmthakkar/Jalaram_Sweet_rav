// ** Icons Import
import { Copy, Circle, Box, Package, RotateCw, AlertTriangle } from 'react-feather'

export default [
  {
    header: 'Forms & Tables'
  },
 
  {
    id: 'wizard',
    title: 'Form Wizard',
    icon: <Package size={20} />,

    navLink: '/forms/wizard'
  },
 
  {
    id: 'formRepeater',
    title: 'Form Repeater',
    icon: <RotateCw size={20} />,
    navLink: '/forms/form-repeater'
  }
]
