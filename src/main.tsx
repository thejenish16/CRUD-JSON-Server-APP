import { createRoot } from 'react-dom/client'
import './index.css'
import 'react-toastify/ReactToastify.css'
import { RouterProvider } from 'react-router'
import { router } from './router/routes'
import { ToastContainer } from 'react-toastify'

createRoot(document.getElementById('root')!).render(
  <>
    <RouterProvider router={router} />
    <ToastContainer position="top-right" autoClose={2500} theme="dark" />
  </>
)
