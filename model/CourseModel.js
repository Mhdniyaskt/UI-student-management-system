const mongoose = new require("mongoose");

const courseSchema = mongoose.Schema({
  courseName: {
    type: String,
    required: true,
  },
  discription: {
    type: String,
  },
  credits: {
    type: Number,
    required: true,
  },
});
const course = mongoose.model("Course", courseSchema);

exports.course = course;
exports.courseSchema = courseSchema;
