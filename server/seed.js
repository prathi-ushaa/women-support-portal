// Run once:  npm run seed
// Creates the admin account (no public registration) and 8 sample resources.
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Admin = require('./models/Admin');
const Resource = require('./models/Resource');

// IMPORTANT: confirm every number and link on the official sites before you submit.
const samples = [
  { category: 'Rights', title: 'Protection from Domestic Violence',
    description: 'The Protection of Women from Domestic Violence Act, 2005 lets a woman seek protection orders, a right to stay in the shared home and monetary relief through a Protection Officer or a magistrate.',
    contactNumber: '181', websiteLink: 'https://wcd.gov.in' },
  { category: 'Rights', title: 'Safe Workplace: Sexual Harassment Law (POSH Act)',
    description: 'The Sexual Harassment of Women at Workplace Act, 2013 requires employers with ten or more staff to set up an Internal Committee to handle complaints. Districts have Local Committees for other cases.',
    contactNumber: '', websiteLink: 'https://wcd.gov.in' },
  { category: 'Scheme', title: 'Beti Bachao Beti Padhao',
    description: 'A Government of India campaign started in 2015 to improve the child sex ratio and to support the survival, protection and education of girl children.',
    contactNumber: '', websiteLink: 'https://wcd.gov.in' },
  { category: 'Scheme', title: 'Sukanya Samriddhi Yojana',
    description: 'A small savings scheme for the girl child. An account can be opened in the name of a girl below ten years of age at a post office or an authorised bank.',
    contactNumber: '', websiteLink: 'https://www.indiapost.gov.in' },
  { category: 'Helpline', title: 'Women Helpline 181',
    description: 'A 24-hour toll-free helpline for women affected by violence. It gives first support, information and referral to police, hospitals and One Stop Centres.',
    contactNumber: '181', websiteLink: '' },
  { category: 'Helpline', title: 'Emergency Response Support System 112',
    description: 'India\'s single emergency number for police, fire and ambulance. Call it if you or someone near you is in immediate danger.',
    contactNumber: '112', websiteLink: '' },
  { category: 'Organization', title: 'National Commission for Women (NCW)',
    description: 'A statutory body set up in 1992 to protect women\'s rights. It accepts complaints about violence and discrimination and can take up cases for investigation.',
    contactNumber: '7827170170', websiteLink: 'https://ncw.gov.in' },
  { category: 'Organization', title: 'Self Employed Women\'s Association (SEWA)',
    description: 'A trade union of women working in the informal economy, started in Ahmedabad in 1972. It supports members with organising, training, savings and credit.',
    contactNumber: '', websiteLink: 'https://www.sewa.org' },
];

(async () => {
  await mongoose.connect(process.env.MONGO_URI);

  const email = (process.env.ADMIN_EMAIL || 'admin@portal.com').toLowerCase();
  const password = process.env.ADMIN_PASSWORD || 'Admin@123';
  if (await Admin.findOne({ email })) {
    console.log('Admin already exists:', email);
  } else {
    await Admin.create({ name: process.env.ADMIN_NAME || 'Portal Admin', email, password: await bcrypt.hash(password, 10) });
    console.log('Admin created:', email);
  }

  if ((await Resource.countDocuments()) === 0) {
    await Resource.insertMany(samples);
    console.log(`Inserted ${samples.length} sample resources`);
  } else {
    console.log('Resources already exist, skipping samples');
  }
  await mongoose.disconnect();
})().catch((e) => { console.error(e.message); process.exit(1); });
