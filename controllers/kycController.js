
const Kyc = require('../models/Kyc');

exports.submitKyc = async (req, res) => {
  try {
    const files = req.files;

    const profilePhoto = files?.profilePhoto?.[0]?.filename || '';
    const achievementPhotos =
      files?.achievementPhotos?.map(f => f.filename) || [];

    const kyc = new Kyc({
      user: req.user.id,

      personal: {
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        bio: req.body.bio,
        dob: req.body.dob,
        age: req.body.age,
        gender: req.body.gender,
        nationality: req.body.nationality,
        maritalStatus: req.body.maritalStatus,
        mobile: req.body.mobile,
        email: req.body.email,
        currentAddress: req.body.currentAddress,
        permanentAddress: req.body.permanentAddress,
        governmentIdType: req.body.governmentIdType,
        profilePhoto
      },

      family: {
        fatherName: req.body.fatherName,
        motherName: req.body.motherName,
        spouseName: req.body.spouseName,
        childrenDetails: req.body.childrenDetails,
        familyMembers: req.body.familyMembers,
        emergencyName: req.body.emergencyName,
        emergencyNumber: req.body.emergencyNumber,
        emergencyRelation: req.body.emergencyRelation
      },

   social: [
  {
    achievementType: req.body.achievementType,
    title: req.body.achievementTitle,
    description: req.body.achievementDescription,
    year: req.body.achievementYear,
    organization: req.body.organization,
    location: req.body.location,
    photos: achievementPhotos
  }
]
,

      professional: {
        qualification: req.body.qualification,
        fieldOfStudy: req.body.fieldOfStudy,
        occupation: req.body.occupation,
        company: req.body.company,
        industry: req.body.industry,
        experience: req.body.experience,
        location: req.body.workLocation,
        skills: req.body.skills,
        achievements: req.body.professionalAchievements,
        linkedin: req.body.linkedin
      },

      medical: {
        bloodGroup: req.body.bloodGroup,
        allergies: req.body.allergies,
        conditions: req.body.conditions,
        medication: req.body.medication,
        disability: req.body.disability,
        emergencyNotes: req.body.emergencyNotes,
        doctor: req.body.doctor,
        emergencyContact: req.body.medicalEmergencyNumber
      },

      consent: {
        dataConsent: req.body.dataConsent === 'on',
        photoConsent: req.body.photoConsent === 'on',
        declaration: req.body.declaration === 'on',
        date: new Date()
      }
    });

    await kyc.save();

    res.redirect('/user/dashboard?kyc=success');

  } catch (err) {
    console.error(err);
    res.send('KYC submission failed');
  }
};
