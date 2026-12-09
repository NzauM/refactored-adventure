import { createRoot } from 'react-dom/client';
import App from './components/App';
import './index.css'
import { BrowserRouter } from 'react-router';
import { PlantProvider } from './context/PlantContext';

const container = document.getElementById('root');
const root = createRoot(container); 
root.render(
    <BrowserRouter>
     <PlantProvider>
    <App />
     </PlantProvider>
    </BrowserRouter>

);