import mongoose from "mongoose";

const customerDetails = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        customercontact: {
            type: String,
            required: true,
            match: /^(\+63|0)[0-9]{9,10}$/,
        },
        customeremail: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            index: true,
        },
        emergencycontact: {
            type: String,
            required: true,
            match: /^(\+63|0)[0-9]{9,10}$/,           
        },
        customerid: {
            type: String,
            required: true,
            unique: true,
        },
        carplatenumber: {
            type: String,
            required: true,
            unique: true,
            uppercase: true,
            match: /^[A-Z]{3}-?\d{4}$/, // Philippine format: ABC-1234
        },
        vehicletype:{
            type: String,
            required: true,
        }
    },
    { timestamps: true }
);

export default mongoose.model("customerDetails", customerDetails);  

    

