import { useState } from "react";
import { useAuth } from "../../context/authContext.jsx"
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

// import { useNavigate } from "react-router-dom";


const Login = () => {
    const {userLogin} = useAuth();
    const [formDate , setFormDate] = useState({name:"",email:"",password:""})
    // const navigate = useNavigate();

    const handleSubmit = async (e)=>{
        e.preventDefault();
        try{
            const res = await userLogin(formDate);
            toast.success(res.data.message)
            setFormDate({name:"",email:"",password:""})
            
        }
        catch(error){
            console.log(error)
            toast.error("Something is wrong")
        }
    }
  return (
  <section className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
  <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-8">
    <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
      Login
    </h1>

    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Email
        </label>
        <input
          type="email"
          placeholder="Enter your email"
          value={formDate.email}
          onChange={(e) =>
            setFormDate({ ...formDate, email: e.target.value })
          }
          className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Password
        </label>
        <input
          type="password"
          placeholder="Enter your password"
          value={formDate.password}
          onChange={(e) =>
            setFormDate({ ...formDate, password: e.target.value })
          }
          className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
          <div className="flex justify-end">
        <Link to='/forgot-password'> Forget Password</Link>
    </div>
      </div>

      <input
        type="submit"
        value="Login"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg cursor-pointer transition duration-300"
      />
    </form>
  

    <p className="text-center text-gray-600 mt-6">
      Don't have an account?{" "}
      <Link
        to="/register"
        className="text-blue-600 hover:text-blue-700 font-semibold hover:underline"
      >
        Register
      </Link>
    </p>
  </div>
</section>
  )
}

export default Login