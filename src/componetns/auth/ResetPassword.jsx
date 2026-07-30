import { useState } from "react"
import { useAuth } from "../../context/authContext"
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { ArrowLeft, Eye } from "lucide-react";


const ResetPassword = () => {
    const [formData, setFormDate] = useState({email:localStorage.getItem('email') || "" , newPassword:"",confirmPassword:""})
    const {passwordReset} = useAuth();
    
    const handleSubmit = async (e) =>{
        e.preventDefault();
        try{
            const res = await passwordReset(formData)
            toast.success(res.data.message)
            setFormDate({email:"", newPassword:"",confirmPassword:""})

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
            Reset Password
          </h2>
          <p className="body-text pb-4 ">Create a new password for your account..</p>
          <form onSubmit={handleSubmit} className="space-y-4 ">
          


            
           
            
              <div className="flex gap-2 input">
                <Eye/>
              
              <input
            type="password"
            placeholder="Enter new password"
            value={formData.newPassword}
            onChange={(e) =>
              setFormDate({
                ...formData,
                newPassword: e.target.value,
              })
            }
            className=" outline-none w-full"
            required
          />
              </div>

                      <div className="flex gap-2 input">
                <Eye/>
              
                <input
                  type="password"
                  placeholder="Enter your Confirm Password"
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    setFormDate({
                      ...formData,
                      confirmPassword: e.target.value,
                    })
                  }
                  className=" outline-none w-full"
                  required
                />
              </div>

            
              
            
         
            <input type="submit" value="Set Password" className="btn-primary" />
          </form>
          <p className="body-text pt-4">
             Don't have an account?{" "}
            <Link
              to="/login"
              className="text-[#0EBE7F] font-semibold hover:underline"
            >
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </section>


  )
}

export default ResetPassword 

