// const express = require('express');
// const app = express();

// const userModel = require('./usermodel');

// app.get('/', (req, res) => {
//    res.send('Hello World!');
// })
// app.get('/create', async (req, res) => {
//   let createduser =  await userModel.create({
//     name: "John Doe",
//     email: "johndoe@example.com",
//     username: "johndoe"
// })
// res.send(createduser);
// })


// app.get('/update', async (req, res) => {
//     let updateuser = await userModel.findOneAndUpdate({  username :"johndoe"}, {  name :"Kaushal"}, {new:true})
    
//     res.send(updateuser);
   
// })

// app.get('/read', async(req, res) => {
//   let users = await userModel.find();
// res.send(users);
// })


// app.listen(3000);