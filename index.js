//import the require modules
const express = require('express')
const mongoose = require('mongoose')
//create the app 
const app = express();
//define the port number 
const PORT = process.env.PORT || 3000
//add middleware
app.use(express.json())

//define the mongoose expression
const mongoRoute = 'mongodb+srv://carlospalacio_db_user:Parlante12@practicetest.rmitya9.mongodb.net/practiceTest'
//create async function

async function start ()
{
    //connect to mongo
    try{
        await mongoose.connect(mongoRoute)
        console.log("you are connected to your database")

        app.listen(PORT,() => {
            console.log(`listening to upcoming data from DB on ${PORT} `)
        })
    }
    catch (error)
    {
        //handle errors if connection fails 
        console.log(`error to connect to the mongo ${error.message}`)
    }
}
//initialize
start();