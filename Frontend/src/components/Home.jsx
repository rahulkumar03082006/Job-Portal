import Hero from './Hero'
import Category from './Category';
import LatestJobs from './LatestJobs';
import Footer from './Footer';
import { useSelector } from 'react-redux';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate()
  const {user} = useSelector((store)=>store.auth);
  useEffect(()=>{
    if(user?.role == "recruiter"){
      navigate("/admin/companies")
    }
  },[])
  return (
    <div>
      <Hero/>
      <Category/>
      <LatestJobs/>
      <Footer/>
    </div>
  )
}

export default Home; 