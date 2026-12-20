import { Company } from "../models/company.model.js"
import cloudinary from "../utils/cloudinary.js"
import { Readable } from "stream"

//register company
export const registerCompany = async (req, resp) => {
    try {
        const { name } = req.body
        console.log("company name " , name);
        
        const userId = req.id
        const existingCompany = await Company.findOne({ name })
        if (existingCompany) {
            return resp.status(400).json({
                message: "company already exist with this name",
                succcess: false
            })
        }
        const company = new Company({ name, userId: userId })
        await company.save()
        return resp.status(201).json({
            message: "company created successfully",
            succcess: true,
            company
        })

    } catch (error) {
        console.log("error in creating company", error);

    }
}

//loggedin user companies
export const userCompanies = async (req, resp) => {
    try {
        const userId = req.id;
        if (!userId) {
            resp.status(400).json({
                message: "user not found",
                success: false
            })
        }
        const companies = await Company.find({ userId })
        resp.status(200).json({
            message: "companies fetched successfully",
            success: true,
            companies,
        })
    } catch (error) {
        console.log("error in fetching user companies", error);
    }
}

//single company
export const singleCompany = async (req, resp) => {
    try {
        const { id } = req.params;
        const company = await Company.findById(id);
        if (!company) {
            resp.status(404).json({
                message: "company not found",
                succcess: false
            })
        }
        resp.status(200).json({
            message: "company fetched successfully",
            success: true,
            company,
        })
    } catch (error) {
        console.log("error in single company", error);
    }
}

//update company
export const updateCompany = async (req, resp) => {
    try {
        const {id} = req.params;
        const {name , description , website , location } = req.body
        const updateData = {name , description , website , location}
        const company = await Company.findByIdAndUpdate(id , updateData , {new : true })
        if(!company){
            resp.status(400).json({
                message : "company not found",
                success : false
            })
        }
        resp.status(200).json({
            message : "company updated successfully",
            success : true,
            company
        })
    } catch (error) {
        console.log("error in updating company", error);
    }
}