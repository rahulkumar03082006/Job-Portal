import useGetAllJobs from "./hooks/useGetAllJobs"
import JobCard from "./JobCard"
import { useSelector } from "react-redux"

const LatestJobs = () => {
    useGetAllJobs()
     const { allJobs } = useSelector((store) => store.job)
    return (
        <div className='w-full mx-auto flex items-center justify-center flex-col gap-5'>
            <h1 className='ml-6 font-bold text-3xl'>
                Latest jobs & <span className='text-blue-600'>Openings</span>{" "}
            </h1>
            <div className="grid w-full justify-center items-center grid-cols-3 gap-5">
                {
                    allJobs?.slice(0, 6).map((job) => (
                        <JobCard key={job._id} job={job} />
                    ))
                }
            </div>
        </div>
    )
}

export default LatestJobs
