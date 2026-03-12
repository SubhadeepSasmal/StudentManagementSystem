import mongoose from 'mongoose';
const { Schema } = mongoose;

const subjectSchema = new Schema({
  subName: { type: String, required: true },
  code: { type: String, required: true, unique: true },         // Added: Which class this subject belongs to
  teacherName: { type: Schema.Types.String, ref: 'Teacher', required: true }, // Added: Who teaches this subject
});

export default mongoose.model('Subject', subjectSchema);
