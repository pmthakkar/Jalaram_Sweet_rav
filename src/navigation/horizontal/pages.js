// ** Icons Import
import {
  Key,
  User,
  Info,
  Mail,
  File,
  Unlock,
  Circle,
  Square,
  FileText,
  Settings,
  Clipboard,
  DollarSign,
  HelpCircle
} from 'react-feather'

export default [
  {
    id: 'pages',
    title: 'Pages',
    icon: <FileText />,
    children: [
      {
        id: 'authentication',
        title: 'Authentication',
        icon: <Unlock />,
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
            title: 'Reset Password',
            icon: <Circle size={12} />,
            children: [
              
              {
                id: 'verify-email-cover',
                title: 'Cover',
               
                navLink: '/pages/verify-email-cover',
                newTab: true
              }
            ]
          },
         
        ]
      },
      
      {
        id: 'faq',
        title: 'FAQ',
        icon: <HelpCircle />,
        navLink: '/pages/faq'
      },
      

     
      
      
    ]
  }
]
