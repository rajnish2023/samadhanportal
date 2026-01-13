const mongoose = require('mongoose');

const kycSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  personal: {
    firstName: String,
    lastName: String,
    bio: String,
    dob: Date,
    age: Number,
    gender: String,
    nationality: String,
    maritalStatus: String,
    mobile: String,
    email: String,
    currentAddress: String,
    permanentAddress: String,
    governmentIdType: String,
    profilePhoto: String
  },

  family: {
    fatherName: String,
    motherName: String,
    spouseName: String,
    childrenDetails: String,
    familyMembers: Number,
    emergencyName: String,
    emergencyNumber: String,
    emergencyRelation: String
  },

  social: [
  {
    achievementType: String,
    title: String,
    description: String,
    year: String,
    organization: String,
    location: String,
    photos: [String],
    certificates: [String]
  }
]
,

  professional: {
    qualification: String,
    fieldOfStudy: String,
    occupation: String,
    company: String,
    industry: String,
    experience: String,
    location: String,
    skills: String,
    achievements: String,
    linkedin: String
  },

  medical: {
    bloodGroup: String,
    allergies: String,
    conditions: String,
    medication: String,
    disability: String,
    emergencyNotes: String,
    doctor: String,
    emergencyContact: String
  },

  consent: {
    dataConsent: Boolean,
    photoConsent: Boolean,
    declaration: Boolean,
    date: Date
  },

  status: {
    type: String,
    default: 'pending' 
  }

}, { timestamps: true });

module.exports = mongoose.model('Kyc', kycSchema);
