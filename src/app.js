const express = require('express');
const notModel =require("./models/notes.model")

const app = express();

app.use(express.json())


app.post("/notes" ,async (req,res) =>{
     const {title , description} = req.body 

    const note = await notModel.create ({
        title, description
     })

     res.status(201).json({
        message : "Note created successfully",
        note
     })
})






module.exports = app