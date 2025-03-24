import express from "express";
const router = express.Router()
import { adminRegister } from "../controllers/useradmin.controller.js";
import {body} from 'express-validator'


router.post('/register', [
    body('userProfile').isLength({min : 3}).withMessage("profile to be short"),
    body('userPaymentActivity').isNumeric().withMessage('Something went wrong'),
    body('userProfileSecure').isBoolean().withMessage("Something went wrong")
], adminRegister )


export default router