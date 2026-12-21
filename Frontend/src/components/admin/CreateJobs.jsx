import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import axios from "axios"
import { setAdminJobs } from "../../redux/jobSlice"
import { useDispatch, useSelector } from "react-redux"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"


const CreateJobs = () => {
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [inputs, setInputs] = useState({
    title: "",
    description: "",
    salary: 0,
    requirements: "",
    location: "",
    experienceLevel: "",
    jobType: "",
    position: 0,
    company: "",
  })
  const onChangeHandler = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value })
  }

  const { companies } = useSelector((state) => state.company)

  const handlerChange =(value)=>{
    const selectedCompany = companies.find((company)=>company?.name.toLowerCase()==value.toLowerCase())
    setInputs({...inputs , company:selectedCompany?._id})
  }

  const submitHandler = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      const response = await axios.post("https://job-portal-k39n.onrender.com/api/job/post",
        {
          ...inputs
        }, {
        headers: {
          "Content-Type": "application/json"
        },
        withCredentials: true
      })
      if (response.data.success) {
        dispatch(setAdminJobs(response.data.job))
        toast.success(response.data.message)
        navigate(`/admin/jobs`)
      } else {
        toast.error(response.data.message)
      }
    }
   catch (error) {
  console.log("Backend Error:", error.response?.data);
  console.log("Status:", error.response?.status);
  toast.error(error.response?.data?.message || "Error in creating job");
} finally {
      setLoading(false)
    }
  }
  return (
    <div className="py-5">
      <div>
        <h1 className="text-3xl font-bold">Create a new Job</h1 >
      </div>
      <div>
        <div className="flex justify-center items-center mx-auto mt-16">
          <form onSubmit={submitHandler} className='w-125 py-12 mx-auto shadow-md flex flex-col gap-3 border rounded-lg border-black'>
            <h2 className='text-lg font-semibold text-center'>Create New Job</h2>
            <div className="grid w-full px-3 items-center gap-1.5">
              <Label htmlFor="name">Title</Label>
              <Input type="text" name="title" value={inputs.title} onChange={onChangeHandler} placeholder="Enter job title"></Input>
            </div>
            <div className="grid w-full px-3 items-center gap-1.5">
              <Label htmlFor="description">Description</Label>
              <Input type="text" name="description" value={inputs.description} onChange={onChangeHandler} placeholder="Enter job description"></Input>
            </div>
            <div className="grid w-full px-3 items-center gap-1.5">
              <Label htmlFor="salary">Salary</Label>
              <Input type="number" name="salary" value={inputs.salary} onChange={onChangeHandler} placeholder="Enter job salary"></Input>
            </div>
            <div className="grid w-full px-3 items-center gap-1.5">
              <Label htmlFor="requirements">Requirements</Label>
              <Input type="text" name="requirements" value={inputs.requirements} onChange={onChangeHandler} placeholder="Enter job requirements"></Input>
            </div>
            <div className="grid w-full px-3 items-center gap-1.5">
              <Label htmlFor="location">Location</Label>
              <Input type="text" name="location" value={inputs.location} onChange={onChangeHandler} placeholder="Enter job location"></Input>
            </div>
            <div className="grid w-full px-3 items-center gap-1.5">
              <Label htmlFor="experienceLevel">Experience Level</Label>
              <Input type="number" name="experienceLevel" value={inputs.experienceLevel} onChange={onChangeHandler} placeholder="Enter experience level"></Input>
            </div>
            <div className="grid w-full px-3 items-center gap-1.5">
              <Label htmlFor="jobType">Job Type</Label>
              <Input type="text" name="jobType" value={inputs.jobType} onChange={onChangeHandler} placeholder="Enter job type"></Input>
            </div>
            <div className="grid w-full px-3 items-center gap-1.5">
              <Label htmlFor="position">Position</Label>
              <Input type="number" name="position" value={inputs.position} onChange={onChangeHandler} placeholder="Enter job position"></Input>
            </div>
            <div className="grid w-full px-3 items-center gap-1.5 mt-5">
              <Select onValueChange={handlerChange}>
                <SelectTrigger className="w-45">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Company</SelectLabel>
                    {
                      companies.map((company) => (
                        <SelectItem value={company?.name?.toLowerCase()}>
                      {company.name}
                    </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
            <Button disabled={loading} type="submit" className=" mt-12 bg-black text-white w-full hover:bg-black">Create </ Button>
            {
              companies.length == 0 ? (<p className="text-center text-red-600 mt-3"> No companies found please add company to post a job </p>):null
            }
          </form>
        </div>
      </div>
    </div>
  )
}

export default CreateJobs
