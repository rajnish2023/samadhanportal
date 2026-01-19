const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
require('dotenv').config();

const app = express();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser()); 

app.use('/uploads', express.static('uploads'));
app.use(express.static('public'));
app.set('view engine', 'ejs');

app.use('/auth', require('./routes/authRoutes'));
app.use('/kyc', require('./routes/kycRoutes'));
app.use('/admin', require('./routes/adminRoutes'));
app.use('/api/frontend', require('./routes/frontendRoutes'));

const { ensureAuth } = require('./middlewares/authMiddleware');

app.get('/user/dashboard', ensureAuth, (req, res) => {
  res.render('user/dashboard', { user: req.user }); 
});
app.get('/user/kyc', ensureAuth, (req, res) => {
  res.render('user/kyc', { user: req.user });
});

app.listen(process.env.PORT, () => console.log('Server running'));
