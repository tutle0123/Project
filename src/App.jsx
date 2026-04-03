import { HashRouter as BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AIChatbot from './components/AIChatbot'
import Home from './pages/Home'
import QuoteForm from './pages/QuoteForm'
import SearchResults from './pages/SearchResults'
import FuneralDetail from './pages/FuneralDetail'
import MyPage from './pages/MyPage'
import ProgressTracking from './pages/ProgressTracking'

function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen bg-primary-bg">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/quote" element={<QuoteForm />} />
            <Route path="/results" element={<SearchResults />} />
            <Route path="/detail/:id" element={<FuneralDetail />} />
            <Route path="/mypage" element={<MyPage />} />
            <Route path="/progress" element={<ProgressTracking />} />
          </Routes>
        </main>
        <Footer />
        <AIChatbot />
      </div>
    </BrowserRouter>
  )
}

export default App
