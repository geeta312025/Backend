const express = require('express');
const cors =require('cors');
 const db = require('./config/db');

 const useRoutes=require('./routes/userRoutes');
 const postController=require('./routes/postRoutes');

const app=express();

//console.dir(app);


app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors(
    {
        origin:'http://localhost:3000',
        methods:['GET','POST','PUT','patch','DELETE'],
        credentials:true
    }
));

const port =5000;

app.use('/api',useRoutes);
//app.use('/api',postRoutes);

app.get('/:id',(req,res) => {
    console.log(req.params);
});

app.get ('/:id',(req,res)=>{
    res.send('Hello from Express server');
})

app.listen(port,()=>{
    console.log(`server is running on the port ${port}`);
});