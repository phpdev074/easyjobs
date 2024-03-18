import mongoose from 'mongoose';

const { Schema } = mongoose;

const jobProfileSchema = new Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  companyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Compnay',
    required: true
  },
  jobName: {
    type: String,
    required: true
  },
  jobType: {
    type: String,
    enum: ['Full-time', 'Part-time', 'Contract', 'Freelance'],
    required: true
  },
  education: {
    type: String
  },
  address: {
    type: String
  },
  startingSalary: {
    type: Number
  },
  maximumSalary: {
    type: Number
  },
  totalNumberOfStaff: {
    type: Number
  },
  minimumExperience: {
    type: Number
  },
  maximumExperience: {
    type: Number
  },
  genderOfStaffShouldBe: {
    type: String,
    enum: ['Male', 'Female', 'Others'],
    required: true
  },
  candidateSpeakingSkillShouldBe: {
    type: String,
    enum: ['Do not speak English', 'Speak Good English', 'Speak Fluent English']
  },
  isWorkFromHome: {
    type: Boolean,
    default: true
  },
  skills: {
    type: [String]
  },
  suggestedSkills: {
    type: String
  },
  jobDescriptions: {
    type: String
  },
  image: {
    type: String
  }
}, { timestamps: true });

const JobProfile = mongoose.model('JobProfile', jobProfileSchema);

export default JobProfile;
