import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/archivo/wght.css'
import '@fontsource-variable/source-serif-4/wght.css'
import './styles/site.css'
import App from './App'

const root = document.getElementById('root')!
// As páginas de idioma já vêm prontas do build; a raiz do site e o modo dev começam vazios.
if (root.hasChildNodes()) hydrateRoot(root, <App />)
else createRoot(root).render(<App />)
