const db = require('../config/db');

exports.getAlluser = (req, res) => {
    const cust_id = req.params.id;
    const query = "SELECT * FROM customer";
    db.query(query, (err, results) => {
        if (err) {
            console.log('Error fetching customers:', err);
           
        } else {
            res.json(results);
        }
    });
};

exports.insertUser = (req, res) => {
    const { cust_id, cust_name ,Gmail} = req.body;

    const query = "INSERT INTO customer (cust_id, cust_name) VALUES (?, ?)";

    db.query(query, [cust_id, cust_name,Gmail], (err, results) => {
        if (err) {
            console.log('Error inserting user:', err);
           
        } else {
            res.json({ message: 'User inserted successfully', userId: results.insertId });
        }
    });
};

exports.getAlluserbyId = (req, res) => {
    const cust_id = req.params.id;

    const query = "SELECT * FROM customer WHERE cust_id = ?";
    db.query(query, [cust_id], (err, results) => {
        if (err) {
            console.log('Error fetching user by ID:', err);
            
        } else {
            res.json(results);
        }
    });
};

exports.updateUser = (req, res) => {
    const cust_id = req.params.id;
    const { cust_name, Gmail } = req.body;

    const query = "UPDATE customer SET cust_name = ?, Gmail = ? WHERE cust_id = ?";
    db.query(query, [cust_name, Gmail, cust_id], (err, results) => {
        if (err) {
            console.log('Error updating user:', err);
        } else {
            res.json({ message: 'User updated successfully' });
        }
    });
};

exports.deleteUser = (req, res) => {
    const cust_id = req.params.id;

    const query = "DELETE FROM customer WHERE cust_id = ?";
    db.query(query, [cust_id], (err, results) => {
        if (err) {
            console.log('Error deleting user:', err);
           
        } else {
            res.json({ message: 'User deleted successfully' });
        }
    });
};




//exports.getuserbyId=(req,res) =>{
 //   const emp_id=req.params.id;

   // const query="select * form emp where emp_id=?";

    //db.query(query,[emp_id],(err,results)=>{
        //if(err){
          //  console.log('error fetching books by id',err);
        //}
       // else{
       //     res.json(results);
   //     }
   // })
//}

// exports.updateUser=(req,res)=>{
//     const userId=req.params.id;
//     const{username,email,}=req.body;

//     const query="update users set usename=?,email=?where user_id=?";

//     db.query(query,[username,email,userid],(err,results)=>{
//         if(err){
//             console.log('error upadting user',err);
//         }
//     })   
// }


