import express, { urlencoded } from "express"
import cookieParser from "cookie-parser"
import cors from "cors"
import dotenv from "dotenv"
import { connectDB } from "./config/dbConnection.js"
import userRoutes from "./routes/user.routes.js"
import companyRoutes from "./routes/company.routes.js"
import jobRoutes from "./routes/job.routes.js"
import applicationRoutes from "./routes/application.routes.js"
import { v2 as cloudinary } from "cloudinary"

dotenv.config({})
const app = express()


// middleware
app.use(express.json())
app.use(urlencoded({ extended: true }))
app.use(cookieParser())

const corsOptions = {
    origin: [
        "http://localhost:5173",
        "https://job-portal-wine-seven.vercel.app/"
    ],
    credentials: true
}

app.use(cors(corsOptions))


const PORT = process.env.PORT || 3000

// api endPoints

app.use("/api/user" , userRoutes)
app.use("/api/company" , companyRoutes)
app.use("/api/job" , jobRoutes)
app.use("/api/application" , applicationRoutes)

cloudinary.config({
    cloud_name: "e021cnff",
    api_key: "988779642612485",
    api_secret: "Rh1r1Fs2uHhTl7LaL5nJTMYY7pY"
});

app.listen(PORT, () => {
    connectDB();
    console.log(`Server is running on this port ${PORT}`);
})
