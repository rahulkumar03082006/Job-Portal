import { Job } from "../models/job.model.js"

//post by admin
export const postJob = async (req, resp) => {
    try {
        const { title, description, salary, requirements, location, experienceLevel, jobType, position, company } = req.body;
        if (!title || !description || !salary || !requirements || !location || !experienceLevel || !jobType || !position || !company) {
            return resp.status(400).json({
                message: "All fields are required",
                success: false
            });
        }
        const userId = req.id;
        const job = new Job({
            title, description, salary, requirements: requirements.split(","), location, experienceLevel, jobType, position: Number(position), company, created_by : userId
        })
        await job.save()
        resp.status(200).json({
            message: "job created successfully",
            success: true,
            job
        })
    } catch (error) {
        console.log("error in post job", error);
    }
}


//get All jobs
export const getAllJobs = async (req, resp) => {
    try {
        const keyword = req.query.keyword || ""
        const query = {
            $or: [
                { title: { $regex: keyword, $options: "i" } },
                { description: { $regex: keyword, $options: "i" } }
            ]
        }
        const jobs = await Job.find(query).populate({
            path : "company"
        }).sort({createdAt : -1})
        if (!jobs) {
            return resp.status(400).json({
                message: "job is not found",
                success: false
            })
        }
        return resp.status(200).json({
            message: "job fetched successfully",
            success: true,
            jobs
        })

    } catch (error) {
        console.log("error in get all jobs", error);
    }
}


//get single job
export const getSingleJob = async (req, resp) => {
    try {
        const { id } = req.params
        const job = await Job.findById(id)
        if (!job) {
            return resp.status(404).json({
                message: "job not found",
                success: false
            })
        }
        return resp.status(200).json({
            message: "job fetched successfully",
            success: true,
            job
        })
    } catch (error) {
        console.log("error in get single job ", error);

    }
}


//admin jobs
export const adminJobs = async (req, resp) => {
    try {
        const adminId = req.id;
        const jobs = await Job.find({ created_by: adminId })
        if (!jobs) {
            resp.status(400).json({
                message: "job not found",
                success: false
            })
        }
        resp.status(201).json({
            message: "job fetched successfully",
            success: true,
            jobs
        })
    } catch (error) {
        console.log("error in get all jobs", error);
    }
}