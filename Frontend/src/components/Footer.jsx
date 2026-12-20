import {Link} from "react-router-dom"
const Footer = () => {
  return (
    <div>
      

<footer className="bg-neutral-primary-soft rounded-base shadow-xs border border-default m-4">
    <div className="w-full max-w-7xl mx-auto p-4 md:py-8">
        <div className="sm:flex sm:items-center sm:justify-between">
            <a href="https://flowbite.com/" className="flex items-center mb-4 sm:mb-0 space-x-3 rtl:space-x-reverse">
                <span className="text-heading self-center text-2xl font-semibold text-orange-600">Jobify</span>
            </a>
            <ul className="flex flex-wrap items-center mb-6 text-sm font-medium text-body sm:mb-0">
                <Link to="/">
                <li>
                    <a className="hover:underline me-4 md:me-6">Home</a>
                </li>
                </Link>
                <Link to="/jobs">
                <li>
                    <a className="hover:underline me-4 md:me-6">Jobs</a>
                </li>
                </Link>
                <li>
                    <a href="#" className="hover:underline me-4 md:me-6">Browsing</a>
                </li>
            </ul>
        </div>
        <hr className="my-6 border-default sm:mx-auto lg:my-8" />
        <span className="block text-sm text-body sm:text-center">© 2026 <a  className="hover:underline">Jobify™</a>. All Rights Reserved.</span>
    </div>
</footer>


    </div>
  )
}

export default Footer
