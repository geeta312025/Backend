const express =require('express');

const Router = express.Router();

const { getAllposts} =require('../controller/postController');

Router.get('/post',getAllposts);

module.exports=Router;
