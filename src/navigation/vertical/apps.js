// ** Icons Import
import {  Home, Calendar, FileText, Circle, Mail,Codepen, User, Shield, ShoppingBag } from 'react-feather'

export default [
  // {
  //   header: 'Apps & Pages'
  // },
   {
        id: 'eCommerceDash',
        title: 'Dashboard',
        icon: <Home size={12} />,
        navLink: '/dashboard/ecommerce'
      },
 {
        id: 'analyticsDash',
        title: 'Orders',
        icon: <ShoppingBag  size={12} />,
        navLink: '/dashboard/analytics'
      },
  {
    id: 'calendar',
    title: 'Calendar',
    icon: <Calendar size={20} />,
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
    icon: <FileText size={20} />,
    children: [
      {
        id: 'invoiceList',
        title: 'List',
        icon: <Circle size={12} />,
        navLink: '/apps/invoice/list'
      },
      
      {
        id: 'invoiceEdit',
        title: 'Edit',
        icon: <Circle size={12} />,
        navLink: '/apps/invoice/edit'
      },
      {
        id: 'invoiceAdd',
        title: 'Add',
        icon: <Circle size={12} />,
        navLink: '/apps/invoice/add'
      }
    ]
  },

 
   {
        id: 'products',
        title: 'Products',
        icon: <Codepen />,
        navLink: '/apps/products'
      },
   {
        id: 'users',
        title: 'Users',
        icon: <User />,
        navLink: '/apps/users'
      }
]
