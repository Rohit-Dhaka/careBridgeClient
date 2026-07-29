import { Route,  Routes } from 'react-router-dom'
import './App.css'
import Register from './componetns/auth/Register'
import { Toaster } from 'react-hot-toast'
import VerifyEmail from './componetns/auth/VerifyEmail'
import Login from './componetns/auth/Login'
import Navbar from './componetns/layout/Navbar'
import ForgotPassword from './componetns/auth/ForgotPassword'
import VerifyPasswordOtp from './componetns/auth/VerifyPasswordOtp'
import ResetPassword from './componetns/auth/ResetPassword'

function App() {

  return (
    <>
      <Toaster position='top-right' toastOptions={{
        style: {
          background: "#1f2937",
          color: "#ffffff",
          border: "1px solid #4f46e5"
        }
      }} />
      <Navbar/>

      <Routes>
        <Route path='/register' element={<Register/>}  />
        <Route path='/verifyemail' element={<VerifyEmail/>}  />
        <Route path='/login' element={<Login/>}  />
        <Route path='/forgot-password' element={<ForgotPassword/>}  />
        <Route path='/verify-password-otp' element={<VerifyPasswordOtp/>}  />
        <Route path='/resetPassword' element={<ResetPassword/>}  />
      </Routes>

    </>
  )
}

export default App
