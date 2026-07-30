import { useState } from "react"
import { useAuth } from "../../context/authContext.jsx"
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";


const ForgotPassword = () => {
    const [email, setEmail] = useState("")
    const {passwordForgot} = useAuth();
    const navigate = useNavigate();
    
    
    const handleSubmit = async (e) =>{
        e.preventDefault();
        try{
            const res = await passwordForgot({email})
            console.log("email" , res)
            toast.success(res.data.message)
            setEmail("")
            navigate('/verify-password-otp')

            
        }
        catch(error){
            console.log(error)
            toast.error("Something is wrong")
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
                 Verify Email
          </h2>
          <p className="body-text pb-4 ">    Enter your email address to continue.</p>
          <form onSubmit={handleSubmit} className="space-y-4 ">
          


            
            
           
            <div className="flex gap-2 ">
              
              
         

     
        <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input"
              required
            />
            </div>
         
            <input type="submit" value=" Verify Email" className="btn-primary" />
          </form>
        
        </div>
      </div>
    </section>

  )
}

export default ForgotPassword