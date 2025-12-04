// ** Icons Import
import { FileText, Circle, Square, UserCheck } from 'react-feather'

export default [
  {
    id: 'pages',
    title: 'Pages',
    icon: <FileText size={20} />,
    children: [
      
      
      {
        id: 'faq',
        title: 'FAQ',
        icon: <Circle size={12} />,
       
        navLink: '/pages/faq'
      },
      
      
      
      
    ]
  },
  {
    id: 'authentication',
    title: 'Authentication',
    icon: <UserCheck size={20} />,
    children: [
      
      {
        id: 'register',
        title: 'Register',
        icon: <Circle size={12} />,
        children: [
          
         
          {
            id: 'multi-steps-register',
            title: 'Multi-Steps',
           
            navLink: '/pages/register-multi-steps',
            newTab: true
          }
        ]
      },
      
     
      {
        id: 'verify-email',
        title: 'Verify Email',
        icon: <Circle size={12} />,
        children: [
          
          {
            id: 'verify-email-cover',
            title: 'Cover',        navLink: '/pages/verify-email-cover',
            newTab: true
          }
        ]
      },
      
    ]
  },
 
]
