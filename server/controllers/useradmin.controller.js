import useradminModel from "../model/useradmin.model.js";
export const adminRegister = async (req, res, next) => {
  try {
    const {userProfile, userPaymentActivity, userProfileSecure} = req.body;

    if(!userProfile || !userPaymentActivity || !userProfileSecure){
        return res.status(401).json({message : "BAD REQUEST"})
    }


    const newAdmin = useradminModel({
        userProfile,  userPaymentActivity, userProfileSecure
    });


   const createOne =  await newAdmin.save();

   if(createOne){
    return res.status(201).json({message : "ADMIN CREATED"})
   }



  } catch (error) {
    console.log(error)
  }
}
