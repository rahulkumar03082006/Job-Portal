import { useState } from "react";
import { useDispatch, useSelector } from "react-redux"
import axios from "axios"
import { toast } from "react-toastify"
import { setUser } from "../redux/authSlice"

const UpdateProfileModel = ({ isOpen, setIsOpen }) => {
    if (!isOpen) return null;
    const { user } = useSelector((store) => store.auth)
    const dispatch = useDispatch()
    const [loading, setLoading] = useState(false);
    const [inputs, setInputs] = useState({
        name: user?.name,
        email: user?.email,
        bio: user?.profile?.bio,
        skills: user?.profile?.skills?.map((skill) => skill),
        phoneNumber: user?.phoneNumber,
        file: ""
    })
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
        formData.append("phoneNumber", inputs.phoneNumber)
        formData.append("bio", inputs.bio)
        formData.append("skills", inputs.skills)
        if (inputs.file) {
            formData.append("file", inputs.file)
        }
        try {
            const response = await axios.put("https://job-portal-k39n.onrender.com/api/user/update", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
                withCredentials: true
            });
            if (response.data.success == true) {
                setIsOpen(false)
                toast.success("profile updated successfully");
                dispatch(setUser(response.data.user))
            }
        } catch (error) {
            console.log("error in updating profile", error);
        }finally{
            setLoading(false)
        }
        setIsOpen(false)
    }

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 bg-opacity-50">
            <form onSubmit={submitHandler}>
                <div className="bg-white p-6 rounded-lg shadow-lg w-96">
                    <h2 className="text-lg font-semibold mb-4">Update Profile</h2>
                    <input name="name" onChange={onChangeHandler} value={inputs.name} type="text" placeholder="Enter your name" className="w-full border p-2 rounded mb-3" />
                    <input name="email" onChange={onChangeHandler} value={inputs.email} type="text" placeholder="Enter your email" className="w-full border p-2 rounded mb-3" />
                    <input name="phoneNumber" onChange={onChangeHandler} value={inputs.phoneNumber} type="number" placeholder="Enter your Phone Number" className="w-full border p-2 rounded mb-3" />
                    <input name="bio" onChange={onChangeHandler} value={inputs.bio} type="text" placeholder="Enter your bio" className="w-full border p-2 rounded mb-3" />
                    <input name="skills" onChange={onChangeHandler} value={inputs.skills} type="text" placeholder="Enter your skills" className="w-full border p-2 rounded mb-3" />
                    <input onChange={fileHandler} accept="application/pdf" type="file" placeholder="Upload resume" className="w-full border p-2 rounded mb-3" />
                    <div className="flex justify-end gap-3">
                        <button onClick={() => setIsOpen(false)} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">Cancel</button>
                        <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Update</button>
                    </div>
                </div>
            </form>
        </div>
    )
}
export default UpdateProfileModel;