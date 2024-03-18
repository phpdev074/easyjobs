import mongoose from 'mongoose';


    const companySchema = new mongoose.Schema({
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
          },
          companyId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
          },
        companyLogo: {
            type: String,
            required: true
        },
        companyName: {
            type: String,
            required: true
        },
        email: {
            type: String,
            required: true
        },
        phone: {
            type: Number,
            required: true
        },
        address: {
            type: String,
            required: true
        },
        information: {
            type: String,
            required: true
        }
    }); 
    export default mongoose.model('Company', companySchema);
