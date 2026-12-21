import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Button } from "@/components/ui/button"
import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import axios from "axios"
import { setSingleCompany } from "../../redux/companySlice"
import { useDispatch } from "react-redux"

const CreateCompany = () => {
    const [name, setName] = useState("")
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate() 
    const dispatch = useDispatch()
    const submitHandler = async (e) => {
        e.preventDefault()
        try {
            setLoading(true)
            const response = await axios.post("https://job-portal-k39n.onrender.com/api/company/register",
                
                {
                    name
                }, {
                headers: {
                    "Content-Type": "application/json"
                },
                withCredentials: true
            })
            console.log(response.data)
            if (response.data.succcess) {
                dispatch(setSingleCompany(response.data.company))
                toast.success(response.data.message)
                navigate(`/admin/update/company/${response.data.company._id}`)
            } else {
                toast.error(response.data.message)
            }   
        }
        catch (error) {
            console.log("Error in creating company" , error);
            toast.error("An error occurred while creating the company.")
        }finally{
            setLoading(false)
        }
    }
    return (
        <div className="py-16">
            <div>
                <h1 className="text-3xl font-bold">Create a new company</h1 >
            </div>
            <div>
                <div className="flex justify-center items-center mx-auto mt-16">
                    <form className='w-125 py-12 mx-auto shadow-md flex flex-col gap-3 border rounded-lg border-black'>
                        <h2 className='text-lg font-semibold text-center'>Create New Company</h2>
                        <div className="grid w-full px-3 items-center gap-1.5">
                            <Label htmlFor="name">Name</Label>
                            <Input type="text" name="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter company name"></Input>
                        </div>
                        {
                            loading ? ("Logging please wait...") : (<Button onClick={submitHandler} disabled={loading} type="submit" className=" bg-black text-white w-125 hover:bg-black">Create </ Button>)
                        }
                    </form>
                </div>
            </div>
        </div>
    )
}

export default CreateCompany
