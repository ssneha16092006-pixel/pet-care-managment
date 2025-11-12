import Owner from "../models/Owner.js";

export const createOwner = async (req, res) => {
  try {
    const owner = new Owner(req.body);
    const savedOwner = await owner.save();
    res.status(201).json(savedOwner);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const getAllOwners = async (req, res) => {
  try {
    const owners = await Owner.find();
    res.status(200).json(owners);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
