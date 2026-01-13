const Kyc = require('../models/Kyc');

exports.getAllKyc = async (req, res) => {
  try {
    const kycs = await Kyc.find().populate('user');

    res.render('admin/dashboard', {
      user: req.user,  
      kycs
    });

  } catch (err) {
    console.log(err);
    res.send('Error fetching KYC data');
  }
};

exports.approveKyc = async (req, res) => {
  try {
    await Kyc.findByIdAndUpdate(req.params.id, { status: 'approved' });
    res.redirect('/admin/dashboard');
  } catch (err) {
    console.log(err);
    res.send('Error approving KYC');
  }
}; 

exports.rejectKyc = async (req, res) => {
  try {
    await Kyc.findByIdAndUpdate(req.params.id, { status: 'rejected' });
    res.redirect('/admin/dashboard');
  } catch (err) {
    console.log(err);
    res.send('Error rejecting KYC');
  }
};
