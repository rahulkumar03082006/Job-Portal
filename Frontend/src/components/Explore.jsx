import { useSelector } from 'react-redux'
import Job from './Job'
const Explore = () => {
    const { allJobs } = useSelector((store) => store.job)
    return (
        <div className='py-8'>
            <h1 className='text-2xl font-bold my-4'>Search results ({allJobs?.length})</h1>
            <div className='grid grid-cols-3 gap-5'>
                {
                    allJobs?.map((job, index) => (
                        <Job key={index} job={job} />
                    ))
                }
            </div>
        </div>
    )
}

export default Explore
