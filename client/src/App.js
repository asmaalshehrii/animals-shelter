import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { useTranslation } from 'react-i18next';
import './i18n';

import GlobalStyles from './styles/GlobalStyles';
import theme from './styles/theme';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Adoption from './pages/Adoption';
import Rescue from './pages/Rescue';
import Volunteer from './pages/Volunteer';
import Fostering from './pages/Fostering';

function App() {
  const { i18n } = useTranslation();
  
  // Set document direction based on language
  React.useEffect(() => {
    document.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <Router>
        <div className="App">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/adoption" element={<Adoption />} />
              <Route path="/rescue" element={<Rescue />} />
              <Route path="/volunteer" element={<Volunteer />} />
              <Route path="/fostering" element={<Fostering />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
