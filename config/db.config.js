const mongoose = require ('mongoose');

mongoose.connect(process.env.URL).then(()=>{
    console.log("database is connected");
}).catch((err)=>{
    console.log("database is not connected",err); 
}) 