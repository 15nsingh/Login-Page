import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import { ErrorPage } from './Components/pages/ErrorPage'
import { AgePage } from './Components/pages/AgePage'
import { EmailPage } from './Components/pages/EmailPage'
import { OtpPage } from './Components/pages/OtpPage'
import { AboutPage } from './Components/pages/AboutPage'



function App() {

  return (<>
  <BrowserRouter>
    <Routes>
      <Route path='*'element={<ErrorPage />} />
      <Route path='/'element={<AgePage />} />
      <Route path='/email'element={<EmailPage />} />
      <Route path='/email/otp'element={<OtpPage />} />
      <Route path='/about' element={<AboutPage />} />
    </Routes>
  </BrowserRouter>
  </>)
}

export default App