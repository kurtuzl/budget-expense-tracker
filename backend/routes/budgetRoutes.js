const router = require("express").Router();
const Budget = require("../models/Budget");
const auth = require("../middleware/auth");

// ✅ ADD ALLOWANCE
router.post("/", auth, async (req,res)=>{
  try{
    const {month, totalBudget} = req.body;
    const userId = req.user.id;

    if(!totalBudget){
      return res.status(400).json({msg:"Amount required"});
    }

    let data = await Budget.findOne({userId,month});

    if(!data){
      data = await Budget.create({
        userId,
        month,
        totalBudget: 0,
        totalExpenses: 0,
        expenses: [],
        allowances: []
      });
    }

    // SAVE ENTRY
    data.allowances.push({
      amount: Number(totalBudget)
    });

    // UPDATE TOTAL
    data.totalBudget += Number(totalBudget);

    if(data.totalBudget < 0){
      data.totalBudget = 0;
    }

    await data.save();
    res.json(data);

  }catch(err){
    console.log(err);
    res.status(500).json({msg:"Server error"});
  }
});


// ✅ UPDATE ALLOWANCE
router.put("/allowance/:id", auth, async (req,res)=>{
  try{
    const {month, amount} = req.body;
    const userId = req.user.id;

    let data = await Budget.findOne({userId,month});

    const item = data.allowances.id(req.params.id);

    if(!item){
      return res.status(404).json({msg:"Allowance not found"});
    }

    data.totalBudget -= item.amount;

    item.amount = Number(amount);

    data.totalBudget += Number(amount);

    await data.save();
    res.json(data);

  }catch(err){
    console.log(err);
    res.status(500).json({msg:"Server error"});
  }
});


// ✅ DELETE ALLOWANCE
router.delete("/allowance/:id/:month", auth, async (req,res)=>{
  try{
    const { id, month } = req.params;
    const userId = req.user.id;

    let data = await Budget.findOne({userId,month});

    const item = data.allowances.id(id);

    if(!item){
      return res.status(404).json({msg:"Allowance not found"});
    }

    data.totalBudget -= item.amount;

    data.allowances = data.allowances.filter(
      a => a._id.toString() !== id
    );

    if(data.totalBudget < 0){
      data.totalBudget = 0;
    }

    await data.save();
    res.json(data);

  }catch(err){
    console.log(err);
    res.status(500).json({msg:"Server error"});
  }
});


// ✅ RESET ALLOWANCE
router.post("/reset", auth, async (req,res)=>{
  try{
    const {month} = req.body;
    const userId = req.user.id;

    let data = await Budget.findOne({userId,month});

    if(!data){
      return res.status(404).json({msg:"No data"});
    }

    // ✅ subtract all allowance amounts
    const totalAllowance = data.allowances.reduce(
      (sum,a)=>sum + a.amount, 0
    );

    data.totalBudget -= totalAllowance;

    // clear list
    data.allowances = [];

    // prevent negative
    if(data.totalBudget < 0){
      data.totalBudget = 0;
    }

    await data.save();

    res.json(data);

  }catch(err){
    console.log(err);
    res.status(500).json({msg:"Server error"});
  }
});


// ================= EXPENSES =================

// ADD
router.post("/expense", auth, async (req,res)=>{
  const {month,title,amount,category} = req.body;
  const userId = req.user.id;

  let data = await Budget.findOne({userId,month});

  data.expenses.push({title,amount,category});
  data.totalExpenses += amount;

  await data.save();
  res.json(data);
});

// UPDATE
router.put("/expense/:id", auth, async (req,res)=>{
  const {month,title,amount,category} = req.body;
  const userId = req.user.id;

  let data = await Budget.findOne({userId,month});
  const exp = data.expenses.id(req.params.id);

  data.totalExpenses -= exp.amount;

  exp.title = title;
  exp.amount = amount;
  exp.category = category;

  data.totalExpenses += amount;

  await data.save();
  res.json(data);
});

// DELETE
router.delete("/expense/:id/:month", auth, async (req,res)=>{
  const { id, month } = req.params;
  const userId = req.user.id;

  let data = await Budget.findOne({ userId, month });

  const exp = data.expenses.id(id);

  data.totalExpenses -= exp.amount;

  data.expenses = data.expenses.filter(
    e => e._id.toString() !== id
  );

  await data.save();
  res.json(data);
});

// GET
router.get("/:month", auth, async (req,res)=>{
  const userId = req.user.id;

  const data = await Budget.findOne({
    userId,
    month: req.params.month
  });

  res.json(data);
});

module.exports = router;