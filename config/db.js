const mysql=require('mysql2');

const db=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'root',
    database:'Department'
})

db.connect((err) =>{
    if(err){
        console.log("Error Connecting to database",err);
    }
    else{
        console.log('connected to database');
    }

})
module.exports= db;