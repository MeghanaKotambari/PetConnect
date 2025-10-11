const mongoose = require("mongoose");

const petschema = new mongoose.Schema({
  petName: {
    type: String,
    required: true,
  },
  petType: {
    type: String,
    required: true,
  },
  petBreed: {
    type: String,
    default: "Unknown",
  },
  petGender: {
    type: String,
    required: true,
  },
  petAge: {
    type: Number,
    required: true,
  },
  petCost: {
    type: Number,
    required: true,
  },
  petImage: {
    type: String,
  },
  petOwnerName: {
    type: String,
    required: true,
  },
  petOwnerEmail:{
    type:String,
    required:true
  },
  petOwnerContact: {
    type: Number,
    rerquired: true,
  },
  petOwnerAddress: {
    type: String,
    required: true,
  },
  dateListed: {
    type: Date,
    default: Date.now,
  },
});
module.exports = mongoose.model("Pet", petschema);
