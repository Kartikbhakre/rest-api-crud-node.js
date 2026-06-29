import mongoose from "mongoose" ;

// schema design (dhancha)
const studentSchema = new mongoose.Schema({
    name :{
        type:String ,
        require:true 
    },
    age : {
        type:Number ,
        require:true
    },
    city : {
        type:String ,
        require:true 
    },
    fees : {
       type:mongoose.Decimal128 ,
       require : true ,
       validate : (value)=> value >= 1000.5
    }
});


//model

const studentModel = mongoose.model("students" , studentSchema);

export default studentModel ;