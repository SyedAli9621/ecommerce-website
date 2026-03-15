const Product = require("./product")
const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const User = require("./user")

const app = express()

app.use(cors())
app.use(express.json())

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/ecommerce")
.then(()=>{
console.log("✅ MongoDB Connected")
})
.catch((err)=>{
console.log("❌ MongoDB Error:",err)
})


// REGISTER API
app.post("/register", async (req,res)=>{

try{

const {email,password} = req.body

const existingUser = await User.findOne({email})

if(existingUser){
return res.json({success:false,message:"User already exists"})
}

const newUser = new User({
email,
password
})

await newUser.save()

res.json({success:true})

}catch(error){

res.json({success:false})

}

})


// LOGIN API
app.post("/login", async (req,res)=>{

try{

const {email,password} = req.body

const user = await User.findOne({email,password})

if(user){
res.json({success:true})
}else{
res.json({success:false})
}

}catch(error){

res.json({success:false})

}

})


// ADD PRODUCT API
app.post("/add-product", async(req,res)=>{

try{

const {name,price,image,category} = req.body

const product = new Product({
name,
price,
image,
category
})

await product.save()

res.json({success:true})

}catch(err){

res.json({success:false})

}

})


// SERVER
app.listen(5000,()=>{
console.log("🚀 Server running on port 5000")
})