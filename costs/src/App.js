import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Home from './components/pages/Home'
import Prompts from './components/pages/Prompts'
import Aulas from './components/pages/Aulas'
import Negocios from './components/pages/Negocios'

import Container from './components/layout/Container'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'

function App() {
  return (
    <Router>
      <Navbar />
      <Container customClass="min-height">
      <Routes>
        
          <Route path="/" element={<Home/>}/>
          <Route path="/prompts" element={<Prompts/>}/>
          <Route path="/negocios" element={<Negocios/>}/>
          <Route path="/aulas" element={<Aulas/>}/>
          
      </Routes>
      </Container>
      <Footer />
    </Router>
  );
}

export default App;
