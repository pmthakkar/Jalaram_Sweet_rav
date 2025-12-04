// ** Icons Import
import {
  Box,
Mail,
  User,
  Circle,
  Shield,
  Calendar,
  FileText,
  
} from 'react-feather'

export default [
  {
    id: 'apps',
    title: 'Apps',
    icon: <Box />,
    children: [
     {
        id: 'analyticsDash',
        title: 'Analytics',
        icon: <Circle size={12} />,
        navLink: '/dashboard/analytics'
      },
     
      {
        id: 'calendar',
        title: 'Calendar',
        icon: <Calendar />,
        navLink: '/apps/calendar'
      },
      {
        id: 'contact',
        title: 'Contact',
        icon: <Mail />,
        navLink: '/apps/contact'
      },
      
      {
        id: 'invoiceApp',
        title: 'Invoice',
        icon: <FileText />,
        children: [
          {
            id: 'invoiceList',
            title: 'List',
            icon: <Circle />,
            navLink: '/apps/invoice/list'
          },
         
          {
            id: 'invoiceEdit',
            title: 'Edit',
            icon: <Circle />,
            navLink: '/apps/invoice/edit'
          },
          {
            id: 'invoiceAdd',
            title: 'Add',
            icon: <Circle />,
            navLink: '/apps/invoice/add'
          }
        ]
      },
     
      {
        id: 'products',
        title: 'Products',
        icon: <Calendar />,
        navLink: '/apps/products'
      },
      {
        id: 'users',
        title: 'Users',
        icon: <User />,
        navLink: '/apps/users'
      },
    ]
  }
]
