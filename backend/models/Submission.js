import mongoose from 'mongoose';

const submissionSchema = new mongoose.Schema({
  assignmentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Assignment',
    required: true
  },
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  link: {
    type: String,
    required: true,
    trim: true
  },
  status: {
    type: String,
    enum: ['submitted', 'reviewing', 'revision', 'approved', 'not_submitted'],
    default: 'submitted'
  },
  score: {
    type: Number,
    min: 0,
    max: 100,
    default: null
  },
  teacherComment: {
    type: String,
    default: ''
  },
  submittedAt: {
    type: Date,
    default: Date.now
  },
  reviewedAt: {
    type: Date
  }
}, { timestamps: true });

export default mongoose.model('Submission', submissionSchema);
