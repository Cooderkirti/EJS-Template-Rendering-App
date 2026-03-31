const express= require("express");
const app= express();
const port= 8000;

app.set("view engine", "ejs");

app.get("/chakka", (req, res)=>{
    let diceval= Math.floor(Math.random()*6)+1;
    res.render("home",{diceval});
})

app.get("/ig/:username/:age",(req, res)=>{
    let{username, age}= req.params;
    res.render("instagram",{username, age});  //pass two object
})
app.get("/rolldice", (req, res)=>{
    let dice= Math.floor(Math.random()* 6)+1;
    res.render("rolldice", { dice});
})

app.get("/ig/:username",(req, res)=>{
    const followers= ["adam", "non", "bob", "kalam"];
    let {username}= req.params;
    res.render("followers",{username, followers});
})

app.listen(port, ()=>{
    console.log(`Server started at port ${port}`);
})