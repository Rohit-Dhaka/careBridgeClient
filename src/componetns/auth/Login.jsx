import { useState } from "react";
import { useAuth } from "../../context/authContext.jsx"
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { ArrowLeft, Eye, Mail } from "lucide-react";

// import { useNavigate } from "react-router-dom";


const Login = () => {
    const {userLogin} = useAuth();
    const [formData , setFormDate] = useState({name:"",email:"",password:""})
    // const navigate = useNavigate();

    const handleSubmit = async (e)=>{
        e.preventDefault();
        try{
            const res = await userLogin(formData);
            toast.success(res.data.message)
            setFormDate({name:"",email:"",password:""})
            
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
            Welcome Back
          </h2>
          <p className="body-text pb-4 ">Sign in to continue to CareBridge.</p>
          <form onSubmit={handleSubmit} className="space-y-4 ">
          


               <div className="input flex gap-2">
              
              <Mail/>
              
           <input
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={(e) =>
                setFormDate({
                  ...formData,
                  email: e.target.value,
                })
              }
              className=" outline-none w-full"
              required
            />
            </div>
            
           
            <div className="flex flex-col  items-end">
              <div className="flex gap-2 input">
                <Eye/>
              
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(e) =>
                    setFormDate({
                      ...formData,
                      password: e.target.value,
                    })
                  }
                  className=" outline-none w-full"
                  required
                />
              </div>
              <Link className="body-text" to="/forgot-password">Forgot Password</Link>
            </div>
         
            <input type="submit" value="Login" className="btn-primary" />
          </form>
          <p className="body-text pt-4">
             Don't have an account?{" "}
            <Link
              to="/register"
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

export default Login