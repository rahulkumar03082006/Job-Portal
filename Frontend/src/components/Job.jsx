import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useNavigate } from "react-router-dom"

const Job = ({ job }) => {
    const navigate = useNavigate()
    const daysAgo = (mongodbTime) => {
        const createdAt = new Date(mongodbTime)
        const currentTime = new Date()
        const timeDifference = currentTime - createdAt
        return Math.floor(timeDifference / (1000 * 24 * 60 * 60));
    }
    return (
        <div>
            <div className="p-5 shadow-md rounded-xl border-2 border-gray-300">
                <p>{daysAgo(job?.createdAt)==0 ? "Today" : daysAgo(job?.createdAt)+ " days"} ago</p>
                <div className="flex gap-3 mt-2 justify-between">
                    <img src="https://img.magnific.com/premium-vector/business-logo-template-minimal-branding-design-vector_53876-136229.jpg?semt=ais_hybrid&w=740&q=80" alt="" className="w-12 h-6 rounded-full" />
                    <div>
                        <h1 className="font-bold text-xl text-gray-700">{job?.company?.name}</h1>
                        <p className="text-gray-700 text-sm ml-3">	{job?.location}</p>
                    </div>
                </div>
                <div className=" mt-2 gap-2">
                    <h1 className="text-2xl font-bold">{job?.title}</h1>
                    <p className="text-base font-medium">{job?.description}</p>
                    <div className="flex gap-4 items-center justify-between mt-8">
                        <Badge className="bg-orange-500 hover:bg-orange-700 cursor-pointer text-white rounded-xl">{job?.position} position</Badge>
                        <Badge className="bg-purple-500 hover:bg-purple-700 cursor-pointer text-white rounded-xl">{job?.jobType}</Badge>
                        <Badge className="bg-pink-500 hover:bg-pink-700 cursor-pointer text-white rounded-xl">{job?.salary} LPA</Badge>
                    </div>
                    <div className="flex justify-between mt-3">
                        <Button onClick={() => navigate(`/job/description/${job._id}`)} className="bg-blue-600 hover:bg-blue-700 rounded-full text-white" >Details</Button>
                        <Button className="bg-orange-600 hover:bg-orange-700 rounded-full text-white" >Save for Later</Button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Job
