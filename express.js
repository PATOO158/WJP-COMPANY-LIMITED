const express = require('express');
const nodeMailer=require('nodemailer')
const bodyParser = require('body-parser');
const path =require('path');
const {MongoClient,ServerApiVersion} =require('mongodb');

require('dotenv').config();
const app= express()

//database connection
let dbConnection;
 dbName='WJPCOMPANYLIMITED'


const connectToDb = (cb) => {
  
 
MongoClient.connect(process.env.uri)
  
    .then((client) => {
      dbConnection = client.db(dbName);
      
      cb();
    })
    .catch((err) => {
      console.error("MongoDB connection error:", err);
      cb(err);
    })
}

const getDb = () => dbConnection;

//Alternative method for connecting to the database
/*
    connectToDb= (cb)=>{
       MongoClient.connect(uri,{
        tls: true,
        tlsAllowInvalidCertificates: false, // Set to true for testing ONLY
        tlsAllowInvalidHostnames: false,
        serverSelectionTimeoutMS: 5000,
        connectTimeoutMS: 10000,

        serverApi:{
            version:ServerApiVersion.v1,
            strict: true,
            deprecationErrors: true,
        }})
       
         .then((client) => {
             dbConnection= client.db(dbName)
             cb()
            })
         .catch(err=>{
             console.log(err)
             return cb(err)});
    },
    getDb= ()=>dbConnection
    */



app.use(express.static('./unchanged'))

//Parse form data
app.use(express.urlencoded({extended: false}))

//Parse json
app.use(express.json())

//Calling the connect to database function
let db
connectToDb((err)=>{
    if (!err){
        app.listen(process.env.PORT,(req,res)=>{
           console.log(' app is listening on port 5000....')
        })

        db=getDb()
    }
})

// POST REQUEST

    
app.post('/send-email', (req,res)=>{
    
    
   let name=req.body
   email=name.email
   clientName=name.name
    

    db.collection('WJP')
    .insertOne(name)
    .then(result=>{
        res.status(201).json(result)
    })
    .catch(err=>{
        res.status(500).json({err:'could not add data'})
    })
  // email part
    const html=`
           <h2>Hello ${clientName}! Thanks for contacting WJP COMPANY LIMITED.</h1>
           <p> </P>
           <p> we have received your request and we will get to you soon</p>
    `;

    

    async function main() {
        const transporter=nodeMailer.createTransport({
            host:'smtp.gmail.com',
            port: 465,
            secure: true,
            auth: {
                user:process.env.clientUser, 
                pass:process.env.clientPassword
            }
        });


        const info =await transporter.sendMail({
            from:process.env.realUser,
            to  : email,
         subject:'WJP contact email',
         html: html,
               
        })
    }
    main()
    .catch(e=>console.log(e));

})
