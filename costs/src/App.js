import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Home from './components/pages/Home'
import Prompts from './components/pages/Prompts'
import Aulas from './components/pages/Aulas'
import Negocios from './components/pages/Negocios'

import Container from './components/layout/Container'

function App() {
  return (
    <Router>
      <div>
        <Link to="/">Home</Link>
        <Link to="/prompts">Prompts</Link>
        <Link to="/negocios">Negocios</Link>
        <Link to="/aulas">Aulas</Link>
      </div>
      <Container customClass="min-height">
      <Routes>
        
          <Route path="/" element={<Home/>}/>
          <Route path="/prompts" element={<Prompts/>}/>
          <Route path="/negocios" element={<Negocios/>}/>
          <Route path="/aulas" element={<Aulas/>}/>
          
      </Routes>
      </Container>
      <p>Footer</p>
    </Router>
  );
}

export default App;
