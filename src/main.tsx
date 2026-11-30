import { createRoot } from 'react-dom/client';
import { App } from './App';
import './styles/tokens.css';
import './styles/global.css';
import './styles/scenes.css';
import './styles/demos.css';

createRoot(document.getElementById('root')!).render(<App />);
