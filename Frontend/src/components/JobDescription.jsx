import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux"
import { setSingleJob } from "@/redux/jobSlice"
import { toast } from "react-toastify"

const JobDescription = () => {
  const params = useParams()
  const jobId = params.id
  const dispatch = useDispatch()
  const { user } = useSelector((store) => store.auth)
  const { singleJob } = useSelector((store) => store.job)
  const isInitialApplied = singleJob?.application?.some((item) => item.applicant == user._id || false)
  const [isApplied, setIsApplied] = useState(isInitialApplied);
  useEffect(() => {
    const fetchSingleJob = async () => {
      try {
        const response = await axios.get(`https://job-portal-k39n.onrender.com/api/job/get-single/${jobId}`, {
          withCredentials: true
        });
        if (response.data.success) {
          dispatch(setSingleJob(response.data.job))
        }
      } catch (error) {
        console.error("Error fetching job:", error);
      }
    }
    fetchSingleJob()
  }, [])
  const handleJobApply = async () => {
    try {
      const response = await axios.post(`https://job-portal-k39n.onrender.com/api/application/apply/${jobId}`,
        {},
        {
          withCredentials: true
        }
      );
      if (response.data.success) {
        toast.success(response.data.message)
        setIsApplied(true)
        const updatedData = {
          ...singleJob,
          application: [...singleJob?.application, { applicant: user?._id }]
        }
        }
    } catch (error) {
      console.log("error in job", error);
      toast.error(error.response?.data?.message || "Something went wrong"); 
    }
  }
  return (
    <div className="w-full mx-auto my-8">
      <div className="flex justify-between items-center">
        <div className="flex flex-col gap-3">
          <h1 className="font-bold text-2xl text-gray-800">{singleJob?.title}</h1>
          <div className="flex gap-4 items-center">
            <Badge className="bg-orange-500 hover:bg-orange-700 cursor-pointer text-white rounded-xl">{singleJob?.position} position</Badge>
            <Badge className="bg-purple-500 hover:bg-purple-700 cursor-pointer text-white rounded-xl">{singleJob?.jobType}</Badge>
            <Badge className="bg-pink-500 hover:bg-pink-700 cursor-pointer text-white rounded-xl">{singleJob?.salary} LPA</Badge>
          </div>
        </div>
        <Button onClick={handleJobApply} className={`px-2 rounded-lg bg-orange-600 text-white ${isApplied ? "cursor-not-allowed" : "cursor-pointer"}`} > {isApplied ? "Applied" : "Apply Now"}</Button>
      </div>
      <div className="mt-8">
        <h1 className="font-bold text-2xl text-gray-800">Job Details</h1>
        <hr className="w-full bg-gray-700" />
      </div>
      <div className="mt-6">
        <div className="flex gap-4 items-center">
          <h3 className="font-semibold text-lg">Role:</h3>
          <p>{singleJob?.title}</p>
        </div>
        <div className="flex gap-4 items-center">
          <h3 className="font-semibold text-lg">Location:</h3>
          <p>{singleJob?.location}</p>
        </div>
        <div className="flex gap-4 items-center">
          <h3 className="font-semibold text-lg">Description:</h3>
          <p>{singleJob?.description}</p>
        </div>
        <div className="flex gap-4 items-center">
          <h3 className="font-semibold text-lg">Experience:</h3>
          <p>{singleJob?.experienceLevel} years</p>
        </div>
        <div className="flex gap-4 items-center">
          <h3 className="font-semibold text-lg">Salary:</h3>
          <p>{singleJob?.salary} LPA</p>
        </div>
        <div className="flex gap-4 items-center">
          <h3 className="font-semibold text-lg">Total Applicants:</h3>
          <p>{singleJob?.application?.length} </p>
        </div>
        <div className="flex gap-4 items-center">
          <h3 className="font-semibold text-lg">Posted Date:</h3>
          <p>{singleJob?.createdAt.split("T")[0]}</p>
        </div>
      </div>

    </div>
  )
}

export default JobDescription
