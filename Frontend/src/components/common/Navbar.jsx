import React from 'react'
import { Button } from "../ui/button"
import { Link, useNavigate } from 'react-router-dom'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
    Popover,
    PopoverContent,
    PopoverDescription,
    PopoverHeader,
    PopoverTitle,
    PopoverTrigger,
} from "@/components/ui/popover"
import { useDispatch, useSelector } from 'react-redux'
import store from '../../redux/store'
import axios from 'axios'
import { toast } from 'react-toastify'
import { setUser } from '../../redux/authSlice'

const Navbar = () => {
    const { user } = useSelector((store) => store.auth)
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const logoutHandler = async () => {
        try {
            const response = await axios.get("https://job-portal-k39n.onrender.com/api/user/logout", {
                withCredentials: true
            })
            if (response.data.success) {
                dispatch(setUser(null))
                navigate("/")
                toast.success("Logout successfully")
            }
        } catch (error) {
            console.log("error in logout", error);
        }
    }
    return (
        <div className='h-12 '>
            <div className='flex items-center justify-between py-3'>
                {/* left section */}
                <div>
                    <Link to={"/"}>
                        <h2 className='text-3xl font-bold text-orange-600'>Jobify</h2>
                    </Link>
                </div>
                {/* middle section */}
                <div>
                    <ul className='flex items-center gap-6'>
                        {
                            (user?.role == "student")?(
                        <>
                            <li>
                                <Link to={"/"}>Home</Link>
                            </li>
                            <li>
                                <Link to={"/jobs"}>Jobs</Link>
                            </li>
                            <li>
                                <Link to={"/explore"}>Explore</Link>
                            </li>
                        </>
                        ):(
                        <>
                            <li>
                                <Link to={"/admin/companies"}>Companies</Link>
                            </li>
                            <li>
                                <Link to={"/admin/jobs"}>Jobs</Link>
                            </li>
                        </>
                        )
                        }
                    </ul>
                </div>
                {/* right section */}
                <div className='flex gap-6'>
                    {
                        !user ? (<>
                            <Link to={"/login"}>
                                <Button className="bg-orange-500 text-white hover:bg-orange-700 rounded-lg px-6 py-2">Login</Button>
                            </Link>
                            <Link to={"/signup"}>
                                <Button className="rounded-lg px-6 py-2">Signup</Button>
                            </Link>
                        </>) : <Avatar className="cursor-pointer">
                            <Popover className="bg-gray-500 w-16 h-6 z-10">
                                <PopoverTrigger
                                    render={
                                        <button
                                            type="button"
                                            className="flex! h-10! w-10! items-center! justify-center! rounded-full! border-0! bg-transparent! p-0! shadow-none!"
                                            aria-label="Open profile"
                                        >
                                            <Avatar className="h-10 w-10 cursor-pointer">
                                                <AvatarImage
                                                    src={user?.profile?.profilePhoto || user?.profile}
                                                    className="h-full w-full object-cover"
                                                />
                                                <AvatarFallback>U</AvatarFallback>
                                            </Avatar>
                                        </button>
                                    }
                                />
                                <PopoverContent className="w-80">
                                    <h2 className="text-lg font-semibold text-gray-600">
                                        {user?.name}
                                    </h2>
                                    <p className="mt-2 text-sm text-gray-600">
                                        {user?.profile?.bio}
                                    </p>
                                    <div>
                                        <Link to="/profile">
                                            <Button variant='link'>Profile</Button>
                                        </Link>
                                        <Button onClick={logoutHandler} variant='link'>Logout</Button>
                                    </div>
                                </PopoverContent>
                            </Popover>
                        </Avatar>
                    }
                </div>
            </div>
        </div>
    )
}

export default Navbar