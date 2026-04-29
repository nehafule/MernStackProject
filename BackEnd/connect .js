const mongoose = require('mongoose');

const Cat = mongoose.model('Cat', { name: String });



const dbConnection=async()=>{
    await mongoose.connect('mongodb://localhost:27017/test');
    console.log('Connected to MongoDB');
}

module.exports=dbConnection;
