require('dotenv').config();

const config = {
  baseURL: process.env.BASE_URL || 'https://tronstag.x0pa.ai',

  timeout: 60000,

  users: {
    recruiter: {
      username: process.env.RECRUITER_USER,
      password: process.env.RECRUITER_PASS,
    },
    candidate: {
      email: process.env.CANDIDATE_EMAIL,
      password: process.env.CANDIDATE_PASS,
    }
  },

  appPassword: process.env.APP_PASSWORD,
};

module.exports = config;