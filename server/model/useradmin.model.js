import mongoose from "mongoose";


//create a userAdmin schema
const useradminSchema = new mongoose.Schema({
    userProfile : {
        type : String,
        required : true
    },
    userPaymentActivity : {
        type : Number,
        required : true
    },
    userProfileSecure : {
        type : Boolean,
        required : true
    },

})






const useradminModel =  mongoose.model('userAdmin', useradminSchema);


export default useradminModel