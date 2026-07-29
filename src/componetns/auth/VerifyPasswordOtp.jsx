import { useState } from "react"
import { useAuth } from "../../context/authContext.jsx"
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";


const VerifyPasswordOtp = () => {
  const [formDate, setFormDate] = useState({email: localStorage.getItem("email") || " " , otp:""})
  const {OtpPasswordVerify} = useAuth();
  const navigate = useNavigate()

  const handleSubmit = async (e) =>{
    e.preventDefault();
    try{
      const res = await OtpPasswordVerify(formDate)
      toast.success(res.data.message)
      setFormDate({email:"",otp:""})
      navigate("/resetPassword")
    }
    catch(error){
      console.log(error)
    }
  }

  return (
    <section>
      <div className="container">

      <form onSubmit={handleSubmit}>
        <input type="number" placeholder="Enter your otp" value={formDate.otp} onChange={(e) => setFormDate({...formDate, otp:e.target.value})} />
        <input type="submit" value="Verify otp" />
      </form>
      </div>
    </section>
  )
}

export default VerifyPasswordOtp