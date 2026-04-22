import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import Footer from './components/Footer';


const App = () => {
  return (
    <Router>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          {/* Add other routes here */}
          <Route path="*" element={<div className="p-20 text-center">Page Not Found</div>} />
        </Routes>
      </main>
      <Footer />

    </Router>
  );
}

export default App;