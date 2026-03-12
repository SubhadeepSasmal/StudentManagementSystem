import mongoose from 'mongoose'

const studentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  name: String,
  email: String,
  password: String,
  registrationNo: String,
  class: String,
  year: String,
  subjectname: [{ type: String }],
});

export default mongoose.model("Student", studentSchema);
