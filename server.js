const express=require("express")
const fs=require("fs")
const app=express()
app.use(express.json())
app.post("/students",(req,res)=>{
    const stud=req.body
    if(stud){
    const data=JSON.parse(fs.readFileSync("./db.json","utf-8"))
    const id=data.Students.length+1
    const newstud={id,...stud}
    data.Students.push(newstud)
 fs.writeFileSync("./db.json",JSON.stringify(data,null,2))
res.status(201).json({ Msg: "New Student Added" });
    }else{
res.status(400).json({Msg:"Not Abel To Add"})
    }
})
app.get("/students",(req,res)=>{
const data=JSON.parse(fs.readFileSync("./db.json","utf-8"))
const students=data.Students
if(students.length>0){
    res.status(200).json(students)
}else{
    res.status(400).json({Msg:"No Students Are Avalaible"})
}
})
app.get("/students/get",(req,res)=>{
    const cour=req.query.course
     if (!cour) {
        return res.status(400).json({ Msg: "Course query parameter is required" });
    }
    const data=JSON.parse(fs.readFileSync("./db.json","utf-8"))
    const Stu=data.Students.filter(student=>
        student.course.toLowerCase().includes(cour.toLowerCase())
    )
    if(Stu.length>0){
        res.status(200).json(Stu)
    }else{
        res.status(404).json({Msg:"404 Not Found"})
    }
})
app.get("/students/:id",(req,res)=>{
   const id=req.params.id
   const data=JSON.parse(fs.readFileSync("./db.json","utf-8"))
   const stuId=data.Students.find(stu=>stu.id==id)
   if(stuId!=-1){
    res.status(200).json(stuId)
   }else{
    res.status(404).json({Msg:"404 Not Found"})
   }
})
app.put("/students/:id",(req,res)=>{
    const id=req.params.id
    const data=JSON.parse(fs.readFileSync("./db.json","utf-8"))
    const index=data.Students.findIndex(ind=>ind.id==id)
    if(index!==-1){
    data.Students[index]={...data.Students[index],...req.body}
    fs.writeFileSync("./db.json",JSON.stringify(data,null,2))
    res.status(200).json({Msg:"Updated Successfully"})
    }else{
        res.status(404).json({Msg:"404 Not Found"})
    }
})
app.delete("/students/:id",(req,res)=>{
    const id=req.params.id
    const data=JSON.parse(fs.readFileSync("./db.json","utf-8"))
    const index=data.Students.findIndex(ind=>ind.id==id)
    if(index!=-1){
        data.Students.splice(index,1)
        fs.writeFileSync("./db.json",JSON.stringify(data,null,2))
        res.status(200).json({Msg:"Deleted Successfully"})
    }else{
        res.status(404).json({Msg:"404 Not Found"})
    }
})
app.listen(5000,()=>{
    console.log("Server Start At 5000")
})