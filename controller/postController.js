const db = require('../config/db');

const getAllposts=(req,res)=>{
    const query ="select *from customer";

    db.query(query, (err,results)=>{
        if(err){
            console.log('error fetching customer',err);

        }
        else {
            res.json(results);

        }
    })
}
module.exports={
    getAllposts
}