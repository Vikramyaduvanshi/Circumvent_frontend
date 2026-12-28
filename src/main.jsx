
import { createRoot } from 'react-dom/client'

import App from './App.jsx'
import { Themeprovider } from './context/Authcontext.jsx'


createRoot(document.getElementById('root')).render(

<Themeprovider>

  
 <App />
</Themeprovider>

)
