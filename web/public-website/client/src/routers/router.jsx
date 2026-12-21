import { createBrowserRouter } from 'react-router';
import MainLayout from '../Layouts/MainLayout';
import Contact from '../pages/ContactPage';

// ... other page imports/placeholders ...

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <h1 className='text-center'>Home</h1> },
      { path: 'products', element: <h1 className='text-center'>Product</h1> },
      { path: 'categories', element: <h1 className='text-center'>Categories</h1> },
      { path: 'about', element: <h1 className='text-center'>About</h1> },
      { path: 'contact', element: <Contact /> },
      { path: '*', element: <h1 className='text-center'>Not Found</h1> },
    ],
  },
  {
    path: '/login',
    element: <h1 className='text-center'>Login</h1>,
  },
]);

export default router;
