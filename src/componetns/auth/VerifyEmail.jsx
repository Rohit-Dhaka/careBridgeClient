import { useState } from "react";
import { useAuth } from "../../context/authContext"
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";


const VerifyEmail = () => {
    const {emailVerify}  = useAuth();
    const [formData , setFormDate] = useState({otp:"" , email: localStorage.getItem("email") || ""})
    const navigate = useNavigate();
    
    const handleSubmit = async (e)=>{
      e.preventDefault();
      try{
        const res = await emailVerify(formData)
        console.log(res)
        toast.success(res.data.message)
        setFormDate({otp:"" , email:""})
        navigate("/login")
      }
      catch(error){
        console.log(error)
        toast.error(error.response?.data?.message || "Sometiing is wrong")
      }
    }
  return (
    <section>
        <div className="contaienr">
            <form onSubmit={handleSubmit}>
                <input type="number" value={formData.otp} onChange={(e)=> setFormDate({...formData,otp:e.target.value})} />
                <input type="submit" value="Send" />
            </form>
        </div>
    </section>
  )
}

export default VerifyEmail
