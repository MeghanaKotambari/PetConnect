const petModel = require("../models/pet.model");

module.exports.createpost = async (req, res) => {
  try {
    const {
      petName,
      petType,
      petAge,
      petBreed,
      petGender,
      petCost,
      petImage,
      petOwnerName,
      petOwnerEmail,
      petOwnerContact,
      petOwnerAddress,
    } = req.body;
    if (
      !petName ||
      !petType ||
      !petBreed ||
      !petGender ||
      !petAge ||
      !petCost ||
      !petImage ||
      !petOwnerName ||
      !petOwnerEmail||
      !petOwnerContact ||
      !petOwnerAddress
    ) {
      return res.status(404).json({ message: "All fields are required" });
    }
    const newcreate = await petModel.create({
      petName,
      petType,
      petBreed,
      petGender,
      petAge,
      petCost,
      petImage,
      petOwnerName,
      petOwnerEmail,
      petOwnerContact,
      petOwnerAddress,
    });
    if (!newcreate) {
      return res
        .status(500)
        .json({ message: "Error in creating new user", error });
    }

    return res.status(201).json({ message: "PetPost created successfully",success:true,pet:newcreate });
  } catch (error) {
    return res.status(500).json({ message: "Error in creating post", error });
  }
};

module.exports.getallposts = async (req, res) => {
  try {
    const pets = await petModel.find();
    if (!pets) {
      return res.status(404).json({ message: "No pets found" });
    }
    return res.status(201).json({
      message: "All pet posts fetched successfully",
      success: true,
      pets: pets,
    });
  } catch (error) {
    return res.status(500).json({ message: "Error in getting all posts" });
  }
};

module.exports.getpostbyId = async (req, res) => {
  try {
    const { id } = req.params;
    const pet = await petModel.findById(id);
    if (!pet) {
      return res.status(404).json({ message: "Pet post not found", error });
    }
    return res.status(201).json({
      message: "Pet post fetched successfully",
      success: true,
      pet: pet,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error in getting post by Id", error });
  }
};
