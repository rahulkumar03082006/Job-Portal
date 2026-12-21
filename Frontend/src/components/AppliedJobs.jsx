import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { useEffect, useState } from "react"
import axios from "axios"


const AppliedJobs = () => {
    
    const [jobs, setJobs] = useState([])

    useEffect(() => {
        const fetchAppliedJobs = async () => {
            try {
                const res = await axios.get(
                    "https://job-portal-k39n.onrender.com/api/application/get",
                    { withCredentials: true }
                )

                if (res.data.success) {
                    setJobs(res.data.appliedJobs)
                }
            } catch (error) {
                console.log("Error fetching applied jobs:", error)
            }
        }

        fetchAppliedJobs()
    }, [])


    return (
        <div className="w-[full] mx-auto mt-5">
            <div className="w-[80%] mx-auto rounded-md border-2 border-gray-200 p-4">
                <h1 className="text-2xl font-bold text-gray-800">Applied Jobs</h1>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="text-base font-semibold">Date</TableHead>
                            <TableHead className="text-base font-semibold">Job Role</TableHead>
                            <TableHead className="text-base font-semibold">Company</TableHead>
                            <TableHead className="text-base font-semibold">Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {jobs.map((job, index) => (
                            <TableRow key={index}>
                                <TableCell className="text-base font-medium">{new Date(job.createdAt).toLocaleDateString("en-GB")}</TableCell>
                                <TableCell className="text-base font-medium">{job.job?.title || "N/A"}</TableCell>
                                <TableCell className="text-base font-medium">{job.job?.company?.name || "N/A"}</TableCell>
                                <TableCell className="text-base font-medium">
                                    <Badge className="bg-red-600 text-white cursor-pointer rounded-full hover:bg-green-700">{job.status}</Badge>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}

export default AppliedJobs
