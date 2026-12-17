const express= require("express")
const app=express()
app.get("/", (req,res)=>{
    res.send("this is not dashboard")
})
app.listen(4000,()=>{
    console.log("happy BE")}
)