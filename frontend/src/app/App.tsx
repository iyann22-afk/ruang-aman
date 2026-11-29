import React from 'react';
import { RouterProvider } from 'react-router';
import { router } from './routes.js';

export const App: React.FC = () => {
  return <RouterProvider router={router} />;
};

export default App;
