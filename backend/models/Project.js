const mongoose = require('mongoose');
const ProjectSchema = new mongoose.Schema({
  title: String,
  description: String,
  images: [String],
  link: String
});
module.exports = mongoose.model('Project', ProjectSchema);
