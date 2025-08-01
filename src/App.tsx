import React from 'react';
import Navbar from './components/Navbar';
import AnimatedBackground from './components/AnimatedBackground';
import Home from './pages/Home';
import Team from './pages/Team';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

function App() {
  return (
    <div className="App">
      <AnimatedBackground />
      <Navbar />
      <main>
        <Home />
        <Team />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}

export default App; 