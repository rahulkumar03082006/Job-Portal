import { useEffect } from "react";
import { useDispatch } from "react-redux";
import axios from "axios";
import { setCompanies } from "../../redux/companySlice";

const useGetAllCompanies = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    const getAllCompanies = async () => {
      try {
        const response = await axios.get("https://job-portal-k39n.onrender.com/api/company/companies", {
          withCredentials: true,
        });
        if (response.data.success) {
          dispatch(setCompanies(response.data.companies));
        }
      } catch (error) {
        console.log("error in fecthing all jobs", error);
      }
    };
    getAllCompanies();
  }, []);
  return;
};

export default useGetAllCompanies;