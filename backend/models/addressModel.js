import mongoose from 'mongoose';

const addressModel = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required:true,
        ref: 'User'
    },
    fullName: String,
    phoneNumber: String,
    addressLine: String,
    city: String,
    state: String,
    pinCode: String,
},
{
    timestamps: true
});

export default mongoose.model('Address', addressModel);
