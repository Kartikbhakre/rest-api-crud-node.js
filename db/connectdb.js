import mongoose from "mongoose" ;

const connectDB = async (DATABASE_URL)=>{
 
   try{
    // database name
      const DB_OPTION = {
        dbname : "crud" ,
    }
    // promise
     await mongoose.connect(DATABASE_URL , DB_OPTION) ;
     console.log("database is connected")
   
   }
   catch(err){
     console.log(err.message);
   }

}

export default  connectDB ;