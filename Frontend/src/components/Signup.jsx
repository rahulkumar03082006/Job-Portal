import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Button } from "@/components/ui/button"
import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"
import { toast } from "react-toastify"
import axios from "axios"
import { useDispatch, useSelector } from "react-redux"
import store from "../redux/store"
import { setLoading } from "../redux/authSlice"

const Signup = () => {
  const [inputs, setInputs] = useState({
    name: "",
    email: "",
    password: "",
    phoneNumber: "",
    role: ""
  })

  const navigate = useNavigate()

  const dispatch = useDispatch()
  const {loading} = useSelector((store)=>store.auth)

  const onChangeHandler = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value })
  }

  const fileHandler = (e) => {
    setInputs({ ...inputs, file: e.target.files?.[0] })
  }

  const submitHandler = async (e) => {
    e.preventDefault();

    const formData = new FormData()
    formData.append("name", inputs.name)
    formData.append("email", inputs.email)
    formData.append("password", inputs.password)
    formData.append("role", inputs.role)
    formData.append("phoneNumber", inputs.phoneNumber)
    if (inputs.file) {
      formData.append("file", inputs.file)
    }
    try {
      dispatch(setLoading(true))
      const response = await axios.post("https://job-portal-k39n.onrender.com/api/user/signup", formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true
        }
      )
      if (response.data.success == true) {
        toast.success(response.data.message);
        navigate("/login")
      } else {
        toast.error(response.data.message)
      }
    } catch (error) {
      console.log("error in signup", error);
    }
    finally{
      dispatch(setLoading(false))
    }
  }
  return (
    <div>
      <div className="flex justify-center items-center mx-auto mt-16">
        <form onSubmit={submitHandler} className='w-1/3 mx-auto shadow-md flex flex-col gap-3'>
          <h2 className='text-lg font-semibold text-center'>Create your account</h2>
          <div className="grid w-full px-3 items-center gap-1.5">
            <Label htmlFor="name">Name</Label>
            <Input name="name" value={inputs.name} onChange={onChangeHandler} type="text" placeholder="Enter your name" />
          </div>
          <div className="grid w-full px-3 items-center gap-1.5">
            <Label htmlFor="email">Email</Label>
            <Input name="email" value={inputs.email} onChange={onChangeHandler} type="email" placeholder="Enter your email" />
          </div>
          <div className="grid w-full px-3 items-center gap-1.5">
            <Label htmlFor="phone">PhoneNumber</Label>
            <Input name="phoneNumber" value={inputs.phoneNumber} onChange={onChangeHandler} type="number" placeholder="Enter your number" />
          </div>
          <div className="grid w-full px-3 items-center gap-1.5">
            <Label htmlFor="password">Password</Label>
            <Input name="password" value={inputs.password} onChange={onChangeHandler} type="password" placeholder="Enter your password" />
          </div>
          <div className="flex items-center justify-between ml-2">
            <RadioGroup className="flex items-center gap-4 my-5">
              <div className="flex items-center space-x-2">
                <input onChange={onChangeHandler} type="radio" value="student" name="role" className="cursor-pointer" />
                <Label htmlFor="r1">Student</Label>
              </div>
              <div className="flex items-center space-x-2">
                <input onChange={onChangeHandler} type="radio" value="recruiter" name="role" className="cursor-pointer" />
                <Label htmlFor="r2">Recruiter</Label>
              </div>
            </RadioGroup>
            <div className="flex items-center px-3 gap-2">
              <Label>Profile</Label>
              <Input onChange={fileHandler} accept="image/*" type="file" name="file" className="cursor-pointer" />
            </div>
          </div>
          {
            loading ? ("Logging please wait..."):(<Button type="submit" className=" bg-black text-white w-full hover:bg-black">Signup </ Button>)
          }
          <span className="ml-2">Already have an account?</span>
          <Link to="/login" className="text-blue-500 mb-3 ml-2">Login</Link>
        </form>
      </div>
    </div>
  )
}

export default Signup