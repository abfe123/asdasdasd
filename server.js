const express=require('express'); const app=express();
app.post('/api/checkout',(req,res)=>res.json({ok:true}));
app.get('/api/account',(req,res)=>res.json({user:req.user}));
app.listen(3000);
