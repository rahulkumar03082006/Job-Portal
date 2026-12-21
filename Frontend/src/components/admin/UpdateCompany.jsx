import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Button } from "@/components/ui/button"
import { useNavigate, useParams } from "react-router-dom"
import { toast } from "react-toastify"
import axios from "axios"
import { useSelector } from "react-redux"

const UpdateCompany = () => {
    const [inputs, setInputs] = useState({
        name: "",
        date: "",
        location: "",
        website: "",
        description: "",
        file: null,
    })
    const params = useParams()
    const companyId = params.id
    const navigate = useNavigate() 
    const onChangeHandler = (e) => {
        setInputs({ ...inputs, [e.target.name]: e.target.value })
    }

    const fileHandler = (e) => {
        setInputs({ ...inputs, file: e.target.files?.[0] })
    }
    const [loading, setLoading] = useState(false)

    const submitHandler = async (e) => {
        e.preventDefault();

        const formData = new FormData()
        formData.append("name", inputs.name)
        formData.append("description", inputs.description)
        formData.append("website", inputs.website)
        formData.append("location", inputs.location)
        if (inputs.logo) {
            formData.append("logo", inputs.logo)
        }
        try {
            setLoading(true)
            const response = await axios.put(`https://job-portal-k39n.onrender.com/api/company/update/${companyId}`, formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                    withCredentials: true
                }
            )
            if (response.data.success == true) {
                toast.success(response.data.message);
                navigate("/admin/companies")
            } else {
                toast.error(response.data.message)
            }
        } catch (error) {
            console.log("error in updating company", error);
        }
        finally {
            setLoading(false)
        }
    }

    return (
        <div>
            <div className="py-16">
                <div>
                    <h1 className="text-3xl font-bold">Update company</h1 >
                </div>
                <div>
                    <div className="flex justify-center items-center mx-auto mt-16">
                        <form onSubmit={submitHandler} className='w-125 py-12 mx-auto shadow-md flex flex-col gap-3 border rounded-lg border-black'>
                            <h2 className='text-lg font-semibold text-center'>Update Company</h2>
                            <div className="grid w-full px-3 items-center gap-1.5">
                                <Label htmlFor="name">Name</Label>
                                <Input type="text" name="name" value={inputs.name} onChange={onChangeHandler} placeholder="Enter company name"></Input>
                            </div>
                            <div className="grid w-full px-3 items-center gap-1.5">
                                <Label htmlFor="name">Website</Label>
                                <Input type="text" name="website" value={inputs.website} onChange={onChangeHandler} placeholder="Enter company website"></Input>
                            </div>
                            <div className="grid w-full px-3 items-center gap-1.5">
                                <Label htmlFor="name">Description</Label>
                                <Input type="text" name="description" value={inputs.description} onChange={onChangeHandler} placeholder="Enter description"></Input>
                            </div>
                            <div className="grid w-full px-3 items-center gap-1.5">
                                <Label htmlFor="name">Location</Label>
                                <Input type="text" name="location" value={inputs.location} onChange={onChangeHandler} placeholder="Enter company location"></Input>
                            </div>
                            <div className="grid w-full px-3 items-center gap-1.5">
                                <Label htmlFor="name">Logo</Label>
                                <Input type="file" name="logo" onChange={fileHandler} ></Input>
                            </div>
                            <Button disabled={loading} type="submit" className=" bg-black text-white w-125 hover:bg-black">Update </ Button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default UpdateCompany
