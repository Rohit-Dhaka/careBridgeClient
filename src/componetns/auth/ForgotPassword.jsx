import { useState } from "react"
import { useAuth } from "../../context/authContext.jsx"
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";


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
    <section>
        <div className="container">
            <form onSubmit={handleSubmit}>
                <input type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)}  />
                <input type="submit" value="Verify email" />
            </form>
        </div>
    </section>
  )
}

export default ForgotPassword