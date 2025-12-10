require('dotenv').config();

const express = require ('express');
const morgan =require('morgan');

require('./config/db.config');

const port = process.env.Port || 8000;

const app = express();
app.use(express.urlencoded());
app.use(express.json());
app.use(morgan('dev'));

app.use('/api',require('./routes/index'));

app.listen(port,(err)=>{
    if(err){
        console.log("server is not started");
        
    }
    console.log("server is started");
    
});