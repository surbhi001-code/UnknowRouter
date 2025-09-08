const express =require("express");
const app=express();
const PORT=4000;
app.route('/products')
.get((req,res)=>{
    res.send("Here is the list of all products");
})
.post((req,res)=>{
    res.send("A new product has been added");
});
app.route('/categories')
.get((req,res)=>{
    res.send("Here is the list of all categories");
})
.post((req,res)=>{
    res.send("A new category has been created");
});
app.use('*foo',(req,res)=>{res.status(404).send('<h1>404 - Page Not Found</h1>');})
app.listen(PORT,()=>{
    console.log("Server is started");
})
 
 