const mongoose = require("mongoose");

const adoptschema = new mongoose.Schema({
  petId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Pet",
    required: true,
  },
  AdopterName: {
    type: String,
    required: true,
  },
  AdopterEmail: {
    type: String,
    required: true,
  },
  AdopterContact: {
    type: String,
    required: true,
  },
  AdopterAddress: {
    type: String,
    required: true,
  },
  AdoptionMessage: {
    type: String,
    required: true,
  },
  AdoptionDate: {
    type: Date,
    default: Date.now,
  },
});
module.exports = mongoose.model("Adopt", adoptschema);
