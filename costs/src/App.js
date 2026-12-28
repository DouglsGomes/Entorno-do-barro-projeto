import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Home from './components/pages/Home'
import Prompts from './components/pages/Prompts'
import Aulas from './components/pages/Aulas'
import Negocios from './components/pages/Negocios'

function App() {
  return (
    <Router>
      <div>
        <link to="/">Home</link>
        <link to="/">Prompts</link>
        <link to="/">Negocios</link>
        <link to="/">Aulas</link>
      </div>
      <routes>
        <Route path="/">
        <Home/>
        </Route>
         <Route path="prompts">
          <Prompts/>
        </Route>
         <Route path="negocios">
          <Negocios/>
        </Route>
         <Route path="aulas">
          <Aulas/>
        </Route>
      </routes>
      <p>Footer</p>
    </Router>
  );
}

export default App;
