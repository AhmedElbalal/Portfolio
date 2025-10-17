import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App'
import Ecoshop from './pages/Ecoshop'
import './index.css'
import './styles/legacy.css'

const router = createBrowserRouter([
  { path: '/', element: <App /> },
  { path: '/pages/case-studies/ecoshop', element: <Ecoshop /> },
])

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
