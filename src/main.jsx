import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ImagePreview from './Imagepreview.jsx'
import ImageGallery from './Imagegallery.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <ImagePreview/>
    <ImageGallery/>
  </StrictMode>,
)
