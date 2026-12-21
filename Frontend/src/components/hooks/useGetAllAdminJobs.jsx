import { useEffect } from "react";
import { useDispatch } from "react-redux";
import axios from "axios";
import { setAdminJobs } from "../../redux/jobSlice";

const useGetAllAdminJobs = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    const getAllAdminJobs = async () => {
      try {
        const response = await axios.get("https://job-portal-k39n.onrender.com/api/job/get-admin-jobs", {
          withCredentials: true,
        });
        if (response.data.success) {
          dispatch(setAdminJobs(response.data.jobs));
        }
      } catch (error) {
        console.log("error in fecthing all jobs", error);
      }
    };
    getAllAdminJobs();
  }, []);
  return;
};

export default useGetAllAdminJobs;