const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// REGISTER
router.post("/register", async (req,res)=>{
  const {name,email,password}=req.body;

  if(!name||!email||!password){
    return res.status(400).json({msg:"Missing input"});
  }

  const hash = await bcrypt.hash(password,10);
  const user = await User.create({name,email,password:hash});

  res.json(user);
});

// LOGIN
router.post("/login", async (req,res)=>{
  const {email,password}=req.body;

  const user = await User.findOne({email});
  if(!user) return res.status(400).json({msg:"Invalid"});

  const ok = await bcrypt.compare(password,user.password);
  if(!ok) return res.status(400).json({msg:"Invalid"});

  const token = jwt.sign({id:user._id},"secret");

  res.json({token});
});

module.exports = router;