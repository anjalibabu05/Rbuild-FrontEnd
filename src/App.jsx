import './App.css';
import { Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import PageNotFound from './pages/PageNotFound';
import ResumeGeneratorPage from './pages/ResumeGeneratorPage';
import History from "./pages/History";
import Form from "./components/Form";
import LandingPage from './pages/LandingPage';

function App() {
  return (
    <>
      <Header />
      <main style={{ minHeight: "80vh" }}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/resumeGenerator" element={<ResumeGeneratorPage />} />
          <Route path="/form" element={<Form />} />
          <Route path="/history" element={<History />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
