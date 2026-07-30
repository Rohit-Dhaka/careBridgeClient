import { useState } from "react"
import { useAuth } from "../../context/authContext.jsx"
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";


const VerifyPasswordOtp = () => {
  const [formData, setFormDate] = useState({email: localStorage.getItem("email") || " " , otp:""})
  const {OtpPasswordVerify} = useAuth();
  const navigate = useNavigate()

  const handleSubmit = async (e) =>{
    e.preventDefault();
    try{
      const res = await OtpPasswordVerify(formData)
      toast.success(res.data.message)
      setFormDate({email:"",otp:""})
      navigate("/resetPassword")
    }
    catch(error){
      console.log(error)
    }
  }

  return (
  
      <section className="min-h-screen   ">
      <div className="container ">
        <div className="flex gap-2 items-center">

        <Link to='/home' className=" flex gap-2  pt-15 font-medium text-[#0EBE7F] "> <ArrowLeft/> Back to home  </Link>
        </div>
        
        
        
        <div className="sm:w-[420px] w-full mx-auto pt-6">
          <h2 className=" font-Outfit text-[36px] text-center  font-medium pb-4">
             Verify OTP
          </h2>
          <p className="body-text pb-4 ">Enter the 6-digit OTP sent to your email.</p>
          <form onSubmit={handleSubmit} className="space-y-4 ">
          


            
            
           
            <div className="flex gap-2 ">
              
              
         

                 <input
        type="text"
        maxLength={6}
        inputMode="numeric"
        placeholder="Enter 6-digit OTP"
        value={formData.otp}
        onChange={(e) =>
          setFormDate({
            ...formData,
            otp: e.target.value.replace(/\D/g, ""),
          })
        }
        className=" tracking-[0.5em]  input text-center"
        required
      />
            </div>
         
            <input type="submit" value="Verify OTP" className="btn-primary" />
          </form>
        
        </div>
      </div>
    </section>
  
  
  )
}

export default VerifyPasswordOtp