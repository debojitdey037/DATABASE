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



app.get("/getdata",async (req,res)=>{
//async task. await ...
        let allstudent= await Student.find();  //async task
        console.log(allstudent);
        
    let obj={
        "name":"debojit",
        age:20
    };

    
    // res.send("home page");
    // res.send(obj);
    // res.send(allstudent)
    res.render("student.ejs",{allstudent})
})

app.get("/insertdata",(req,res)=>{
    res.render("form.ejs");
})

app.post("/createdata", async (req,res)=>{
    try{
        console.log(req.body);

        let data = await Student.create(req.body);
        console.log(data);

        res.send("data saved successfully");
    }
    catch(err){
        console.log(err);
        res.send("something went wrong.....");
    }
});

app.listen(3000,()=>{
    console.log("server is running at 3000");
    
})