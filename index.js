require("./config/db")
const express=require("express")
const app=express()
const dotenv=require("dotenv")
dotenv.config()
app.use(express.json())
const realEstateRoutes=require("./routes/realEstateRoutes")
app.use("/real-estate",realEstateRoutes)
const PORT=process.env.PORT
app.listen(PORT,()=>{
    console.log(`Server is running at Port ${PORT} `)

})