// ** React Imports
import { lazy } from 'react'
import { Navigate } from 'react-router-dom'


const Contact = lazy(() => import('../../views/apps/contact'))
const Calendar = lazy(() => import('../../views/apps/calendar'))
const Products = lazy(() => import('../../views/apps/products'))
const Users = lazy(() => import('../../views/apps/users'))
const InvoiceAdd = lazy(() => import('../../views/apps/invoice/add'))
const InvoiceList = lazy(() => import('../../views/apps/invoice/list'))
const InvoiceEdit = lazy(() => import('../../views/apps/invoice/edit'))
const InvoicePrint = lazy(() => import('../../views/apps/invoice/print'))
const OrderPreview = lazy(() => import('../../views/apps/invoice/preview'))



const AppRoutes = [
  
  
   {
    element: <Contact />,
    path: '/apps/contact'
  },
  {
    element: <Calendar />,
    path: '/apps/calendar'
  },
  {
  element: <OrderPreview />,
  path: '/apps/order/preview/:id'
},

  {
    element: <InvoiceList />,
    path: '/apps/invoice/list'
  },
 
 
  {
    element: <InvoiceEdit />,
    path: '/apps/invoice/edit/:id'
  },
  {
    path: '/apps/invoice/edit',
    element: <Navigate to='/apps/invoice/edit/4987' />
  },
  {
    element: <InvoiceAdd />,
    path: '/apps/invoice/add'
  },
  {
  path: '/apps/order/print/:id',
  element: <InvoicePrint />,
  meta: { layout: 'blank' }
},

  
  
  {
    element: <Products />,
    path: '/apps/products'
  },
  {
    element: <Users />,
    path: '/apps/users'
  },
  
 
]

export default AppRoutes
