const mongoose = require("mongoose");

const participantSchema = new mongoose.Schema({
  name: String,
  color: String
});

const groupSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    participants: { type: [participantSchema], default: [] }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Group", groupSchema);
