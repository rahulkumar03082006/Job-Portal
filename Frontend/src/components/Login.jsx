import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Button } from "@/components/ui/button"
import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"
import axios from "axios"
import { toast } from "react-toastify"
import { useDispatch, useSelector } from "react-redux"
import { setLoading, setUser } from "../redux/authSlice"
import store from "../redux/store"

const Login = () => {
  const [inputs, setInputs] = useState({
    email: "",
    password: "",
    role: ""
  })

  const navigate = useNavigate()

  const dispatch = useDispatch()

  const { loading } = useSelector((store) => store.auth)
  const onChangeHandler = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value })
  }

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      dispatch(setLoading(true))
      const response = await axios.post("https://job-portal-k39n.onrender.com/api/user/signin", inputs,
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true
        }
      )
      if (response.data.success == true) {
        dispatch(setUser(response.data.user))
        toast.success(response.data.message);
        navigate("/")
      } else {
        toast.error(response.data.message)
      }
    } catch (error) {
      console.log("error in login", error);
    }
    finally {
      dispatch(setLoading(false))
    }
  }
  return (
    <div>
      <div className="flex justify-center items-center mx-auto mt-16">
        <form onSubmit={submitHandler} className='w-1/3 mx-auto shadow-md flex flex-col gap-3'>
          <h2 className='text-lg font-semibold text-center'>Login into your account</h2>
          <div className="grid w-full px-3 items-center gap-1.5">
            <Label htmlFor="email">Email</Label>
            <Input name="email" value={inputs.email} onChange={onChangeHandler} type="email" placeholder="Enter your email" />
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
          </div>
          {
            loading ? ("Creating please wait") : (<Button type="submit" className=" bg-black text-white w-full hover:bg-green-600 ">Login </ Button>)
          }
          <span className="ml-2">Don't have an account?</span>
          <Link to="/signup" className="text-blue-500 mb-3 ml-2">Signup</Link>
        </form>
      </div>
    </div>
  )
}

export default Login