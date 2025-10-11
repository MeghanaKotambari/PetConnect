const adoptModel = require("../models/adopt.model");
const petModel = require("../models/pet.model");
const transporter = require("../services/email.service"); // import your nodemailer transporter

module.exports.adopt = async (req, res) => {
  try {
    const {
      AdopterName,
      AdopterEmail,
      AdopterContact,
      AdopterAddress,
      AdoptionMessage,
      AdoptionDate,
    } = req.body;

    if (
      !AdopterName ||
      !AdopterEmail ||
      !AdopterContact ||
      !AdopterAddress ||
      !AdoptionMessage ||
      !AdoptionDate
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const { petId } = req.params;
    const pet = await petModel.findById(petId).populate();
    if (!pet) {
      return res.status(404).json({ message: "Pet not found" });
    }

    // Create adoption record
    const adoption = await adoptModel.create({
      petId,
      AdopterName,
      AdopterEmail,
      AdopterContact,
      AdopterAddress,
      AdoptionMessage,
      AdoptionDate,
    });

    // Email to pet owner
    const mailOption = {
      from: process.env.EMAIL_USER,
      to: pet.petOwnerEmail,
      subject: `🐾 Your pet ${pet.petName} has a new adoption request!`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <h2>Hi ${pet.petOwnerName},</h2>
          <p>Good news! Someone is interested in adopting your pet <strong>${pet.petName}</strong> 🐶/🐱.</p>

          <h3>Adopter Details:</h3>
          <ul>
            <li><strong>Name:</strong> ${AdopterName}</li>
            <li><strong>Email:</strong> ${AdopterEmail}</li>
            <li><strong>Contact:</strong> ${AdopterContact}</li>
            <li><strong>Address:</strong> ${AdopterAddress}</li>
            <li><strong>Message:</strong> ${AdoptionMessage}</li>
            <li><strong>Requested Adoption Date:</strong> ${new Date(AdoptionDate).toLocaleDateString()}</li>
          </ul>

          <p>Please get in touch with the adopter to proceed with the adoption.</p>

          <br />
          <p>Cheers,</p>
          <p><strong>Team PetConnect</strong></p>
        </div>
      `,
    };

    await transporter.sendMail(mailOption);

    return res.status(201).json({
      message: "Adoption submitted successfully and owner has been notified via email",
      success: true,
      adopt: adoption,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error in adopting pet", error: error.message });
  }
};
