const express = require('express');
const path =require('path');
const app= express()
const {connectToDb,getDb} = require('./db-codes')

// db connection

connectToDb((err)=>
   {
     if (!err){
      app.listen(5000,()=>{
    console.log('App is listening on port 5000....')

}) 

       db= getDb()

    }
   })


//routes



