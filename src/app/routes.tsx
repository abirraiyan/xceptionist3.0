import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import Home from '../pages/Home/Home';
import ServicesPage from '../pages/Services/ServicesPage';
import PortfolioPage from '../pages/Portfolio/PortfolioPage';
import QuotePage from '../pages/Quote/QuotePage';
import ContactPage from '../pages/Contact/ContactPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'services',
        element: <ServicesPage />,
      },
      {
        path: 'portfolio',
        element: <PortfolioPage />,
      },
      {
        path: 'quote',
        element: <QuotePage />,
      },
      {
        path: 'contact',
        element: <ContactPage />,
      },
    ],
  },
]);
