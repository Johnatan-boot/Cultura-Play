import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from './pages/Dashboard/Dashboard';
import ConfigPage  from './pages/ConfigPage/ConfigPage';
import PaginaEventos  from './pages/PaginaEventos/PaginaEventos';
import AgendaPage  from './pages/AgendaPage/AgendaPage';
import CreateEvent  from './pages/CreateEvent/CreateEvent';
import Welcome from './pages/Welcome/Welcome';

function App() {
  return (
    <>
   <Router>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/eventos" element={<PaginaEventos  />} />
        <Route path="/criar-evento" element={<CreateEvent />} />
        <Route path="/agendar-eventos" element={<AgendaPage  />} />
        <Route path="/pagina-configuracoes" element={<ConfigPage   />} />

      </Routes>
    </Router>
    </>
    
  );
}

export default App;
