import mongoose from 'mongoose';
const jobSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  jobType: {
    type: String,
    enum: ['designer', 'developer', 'manager', 'other'], 
    required: true
  },
  availability: {
    type: String,
    enum: ['Full-time', 'Part-Time','Contract','Freelance','Internship','Temporary','Remote','On-site','Project-based','Volunteer'],
    required: true
  },
  education:{
    type:String,
    required:true
  },
  experience: {
    type: String,
    required: true
  },
  skills: {
    type: [String],
    required: true
  },
  currentSalary: {
    type: String,
    required: true
  },
  information: {
    type: String
  },
  expectedSalary: {
    type: String,
    required: true
  }
});

export default mongoose.model('Job', jobSchema);
