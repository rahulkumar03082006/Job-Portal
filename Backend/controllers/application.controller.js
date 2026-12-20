import { Application } from "../models/application.model.js";
import { Job } from "../models/job.model.js";

//apply for job
export const applyForJob = async (req, resp) => {
    try {
        const { jobId } = req.params;
        const userId = req.id;
        const alreadyApplied = await Application.findOne({
            job: jobId,
            applicant: userId
        })
        if (alreadyApplied) {
            return resp.status(400).json({
                message: "Already applied for this job",
                success: false
            })
        }
        const job = await Job.findById(jobId);
        if (!job) {
            return resp.status(404).json({
                message: "job not found",
                success: false
            })
        }
        const newApplication = new Application({ job: jobId, applicant: userId })
        await newApplication.save()
        job.application.push(newApplication._id)
        await job.save()
        resp.status(201).json({
            message: "job applied successfully",
            success: true,
            newApplication
        })

    } catch (error) {
        console.log("error in apply job", error);
    }
}


//get Applied jobs
export const getAppliedJobs = async (req, resp) => {
    try {
        const userId = req.id;
        const appliedJobs = await Application.find({ applicant: userId }).populate({
            path: "job",
            populate: {
                path: "company"
            }
        })
        resp.status(201).json({
            message: "All applied jobs",
            success: true,
            appliedJobs
        })
    } catch (error) {
        console.log("error in getting applied jobs", error);
    }
}


// get all applicants for job 
export const getApplicants = async (req, resp) => {
    try {
        const { jobId } = req.params;
        const applicants = await Job.findById( jobId ).populate({
            path: "application",
            populate: {
                path: "applicant"
            }
        })
        if (!applicants) {
            return resp.status(404).json({
                message: "No Applicants",
                success: false,
            })
        }
        resp.status(201).json({
            message: "All applicants",
            success: true,
            applicants
        })
    } catch (error) {
        console.log("error in getting applicants jobs", error);
    }
}


// change status of application
export const changeStatus = async (req, resp) => {
    try {
        const { status } = req.body;
        const { applicationId } = req.params;

        let application = await Application.findById({ _id: applicationId })
        if (!application) {
            return resp.status(404).json({
                message: "application not found",
                success: false,
            })
        }
        application.status = status.toLowerCase();
        await application.save()
        resp.status(201).json({
            message: "status change successfully",
            success: true,
            application
        })
    } catch (error) {
        console.log("error in change status of application", error);
    }
}