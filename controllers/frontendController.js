const Kyc = require('../models/Kyc');

exports.getAllKyc = async (req,res)=>{
  try{
    const kycs = await Kyc.find()
      .populate("user","name email")
      .sort({createdAt:-1});

    res.json({
      success:true,
      total: kycs.length,
      data: kycs
    });

  }catch(err){
    res.status(500).json({ success:false, message:"Server error" });
  }
};


exports.getKycDetails = async (req,res)=>{
  try{
    const kyc = await Kyc.findById(req.params.id).populate("user");

    if(!kyc){
      return res.status(404).json({ success:false, message:"KYC not found" });
    }

    res.json({
      success:true,
      data: kyc
    });

  }catch(err){
    res.status(500).json({ success:false, message:"Server error" });
  }
};

exports.getKycByUser = async (req,res)=>{
  try{
    const kyc = await Kyc.findOne({ user: req.user.id });
    if(!kyc){
      return res.status(404).json({ success:false, message:"KYC not found" });
    }
    res.json({ success:true, data: kyc });
  }
    catch(err){
    res.status(500).json({ success:false, message:"Server error" });
    }
};


exports.approveKyc = async (req,res)=>{
  await Kyc.findByIdAndUpdate(req.params.id,{status:"approved"});
  res.json({success:true, message:"KYC Approved"});
};

exports.rejectKyc = async (req,res)=>{
  await Kyc.findByIdAndUpdate(req.params.id,{status:"rejected"});
  res.json({success:true, message:"KYC Rejected"});
};

