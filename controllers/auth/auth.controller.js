const bcrypt = require('bcrypt');
const moment = require('moment');
const jwt = require("jsonwebtoken");
const { StatusCodes } = require("http-status-codes");
const { MSG } = require("../../utils/msg");
const { successResponse, errorResponse } = require("../../utils/resFormat");
const UserService = require("../../services/auth/auth-service");
const { log } = require('node:console');

const userService = new UserService();

exports.registerUser = async (req, res) => {
    try {
        const exitsUser = await userService.fetchSingleUser({ email: req.body.email });

        if (exitsUser) {
            return res.json(errorResponse(StatusCodes.BAD_REQUEST, true, MSG.USER_EXIST));
        }

        req.body.password = await bcrypt.hash(req.body.password, 11);
        req.body.create_at = moment().format('DD/MM/YYYY, h:mm:ss a');
        req.body.update_at = moment().format('DD/MM/YYYY, h:mm:ss a');

       if (req.file) {
            req.body.image = req.file.path;
        } else {
            req.body.image = null; 
        }

        const newUser = await userService.registerUser(req.body);

        return res.json(successResponse(StatusCodes.CREATED, false, MSG.USER_CREATED, newUser));
    } catch (error) {
        console.log(error);
        return res.json(errorResponse(StatusCodes.INTERNAL_SERVER_ERROR, true, MSG.SERVER_ERROR));
    }
}

exports.loginUser = async (req,res)=>{
  try {
       console.log(req.body);

       const user= await userService.fetchSingleUser({email:req.body.email});
       if(!user){
        return res.json(errorResponse(StatusCodes.BAD_REQUEST,true,MSG.USER_NOT_FOUND)); 
       }
       console.log(user);
       const matchpass =  bcrypt.compare(req.body.password,user.password)
       if(!matchpass){
        return res.json(errorResponse(StatusCodes.BAD_REQUEST,true,MSG.PASSWORD_NOT_MATCH)); 
       }
    
       const payload ={
        id:user.id
       }

    const token = jwt.sign(payload,process.env.JWT_SECRET);
    return res.json(successResponse(StatusCodes.OK,false,MSG.SUCCESS_LOGIN,{token}));
    } catch (error) {
        console.log(error);
        return res.json(errorResponse(StatusCodes.INTERNAL_SERVER_ERROR, true, MSG.SERVER_ERROR));
    }

}