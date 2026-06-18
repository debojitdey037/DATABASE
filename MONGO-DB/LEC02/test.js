const express=require("express");
const mongoose = require("mongoose");
const app=express();

app.set("view engine","ejs");
app.use(express.json());
app.use(express.urlencoded({extended:true}))



mongoose.connect("mongodb+srv://debojitdey4_0_2:CEzMfHNK5sO47UxQ@cluster0.wz5uhw9.mongodb.net/Hi-Tech")
.then(()=>{
    console.log("mongoDB local wala connected..");
    
})
.catch(()=>{
    console.log("error a gya bhai thik connect kar le");
    
})


//schema of students
const studentSchema=new mongoose.Schema({
    name:String,
    age:Number,
    course:String
})


//model 
const Student=mongoose.model("Student",studentSchema);

app.get("/",(req,res)=>{
    res.render("")
})

app.get("/test",async(req,res)=>{
    let data =await Student.find()
    console.log(data);

    res.send("hello")
    
})



app.listen(3000,()=>{
    console.log("server is running at 3000");
    
})