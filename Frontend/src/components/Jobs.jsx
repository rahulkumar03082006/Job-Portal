import FilterJob from './FilterJob'
import Job from './Job'
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useSearchParams } from 'react-router-dom';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await axios.get(
          "https://job-portal-k39n.onrender.com/api/job/get",
          { withCredentials: true }
        );

        if (res.data.success) {
          setJobs(res.data.jobs);
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchJobs();
  }, []);
  return (
    <div className='w-full mx-auto'>
      <div className='flex gap-4 mt-6'>
        <div className='w-20%'>
          <FilterJob />
        </div>
        <div className='flex-1 w-[88vh]'>
          <div className='grid grid-cols-3 gap-4'>
            {
              jobs.map((job) => (
                <Job key={job._id} job={job} />
              ))
            }
          </div>
        </div>
      </div>
    </div>
  )
}

export default Jobs