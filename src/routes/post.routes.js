const express=require('express')
const jwt=require('jsonwebtoken')


const router=express.Router();


router.post("/create",(req,res)=>{
    const token = req.cookies.token;
    if(!token){
        res.status(401).json({
            message:"unauthorized"
        })
    }
    jwt.verify(token,process.env.JWT_SECRET)

    res.send("post created successfully")
})

module.exports=router;
