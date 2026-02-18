const mongoose=require('mongoose');
async function dbconnect(){
    const mongoUri =
        process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/jobportal';

    try {
        await mongoose.connect(mongoUri);
        console.log('mongodb connected');
    } catch (error) {
        console.log('err while connecting mongodb :',error);
    }
}
module.exports=dbconnect