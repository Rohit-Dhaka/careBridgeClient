import { useState } from "react";
import { useAuth } from "../../context/authContext.jsx";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import {  ArrowLeft, BriefcaseMedical, Eye, Mail, User } from "lucide-react";

function Register() {
  const { register } = useAuth();
  const [formData, setFormDate] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await register(formData);

      localStorage.setItem("email", res.data.user.email);
      toast.success(res.data.message);

      setFormDate({
        name: "",
        email: "",
        password: "",
      });

      navigate("/verifyemail");
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <section className="min-h-screen   ">
      <div className="container ">
        <div className="flex gap-2 items-center">

        <Link to='/home' className=" flex gap-2  pt-15 font-medium text-[#0EBE7F] "> <ArrowLeft/> Back to home  </Link>
        </div>
        
        <div className="sm:w-[420px] w-full mx-auto pt-6">
          <h2 className=" font-Outfit text-[36px] text-center  font-medium pb-4">
            Create Account
          </h2>
          <p className="body-text pb-4 ">Register to continue</p>
          <form onSubmit={handleSubmit} className="space-y-4 ">
            <div className="input flex gap-2">
              <User className=""/>
              <input
                type="text"
                placeholder="Enter your name"
                value={formData.name}
                onChange={(e) =>
                  setFormDate({
                    ...formData,
                    name: e.target.value,
                  })
                }
                className="  outline-none w-full"
                required
              />
            </div>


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
            
            <div className="flex gap-2 input">
              <BriefcaseMedical/>
              <select name="role" className="w-full">
                <option value="">Select Role</option>
                <option value="doctor">Doctor</option>
                <option value="patient">Patient</option>
                <option value="receptionist">Receptionist</option>
              </select>
            </div>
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
      
            <input type="submit" value="Register" className="btn-primary" />
          </form>
          <p className="body-text pt-4">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-[#0EBE7F] font-semibold hover:underline"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Register;
