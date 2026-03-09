import { Routes, Route } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { Home } from './pages/Home'
import { Characters } from './pages/Characters'
import { Models } from './pages/Models/Models';
import './App.css'

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/characters" element={<Characters />} />
        <Route path="/models" element={<Models />}/>
      </Routes>
    </div>
  )
}

export default App
