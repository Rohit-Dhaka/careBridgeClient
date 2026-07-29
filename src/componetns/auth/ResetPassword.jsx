import { useState } from "react"
import { useAuth } from "../../context/authContext"
import toast from "react-hot-toast";


const ResetPassword = () => {
    const [formDate, setFormDate] = useState({email:localStorage.getItem('email') || "" , newPassword:"",confirmPassword:""})
    const {passwordReset} = useAuth();
    
    const handleSubmit = async (e) =>{
        e.preventDefault();
        try{
            const res = await passwordReset(formDate)
            toast.success(res.data.message)
            setFormDate({email:"", newPassword:"",confirmPassword:""})

        }
        catch(error){
            console.log(error)
        }
    }
  return (
    <section>
        <div className="container">
            <form onSubmit={handleSubmit}> 
                <input type="text" placeholder="New Password" value={formDate.newPassword} onChange={(e) => setFormDate({...formDate,newPassword:e.target.value})} />
                <input type="text" placeholder="Confirm Password" value={formDate.confirmPassword} onChange={(e) => setFormDate({...formDate,confirmPassword:e.target.value})} />
                <input type="submit" value="Set password" />
            </form>
        </div>
    </section>
  )
}

export default ResetPassword 

Date: 28 July,2026
Mood:Good 
Gratitude: i am greateful to almost complete authintion task 
Highlight of the day: Today i woke up at 6:34. findin moring routing. or i start to working on careBridge project all day or i almost complete this. in afternoon mummy,papa or anjiyl going to mehandipur . or i contione my projects. 
Thoughs: i feel today i really better as compare to yesday. today i my 6 day. in this day i see lot of change in my self. my mind are programe. or i feel do work every time when i wast my time i discomfort.
Mistake: i become a little angery
Correct above sentens or make it readable or add some line in thouhgs sectoion