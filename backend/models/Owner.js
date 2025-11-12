import mongoose from "mongoose";

const ownerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  contact: { type: String, required: true },
  address: { type: String, required: true }
});

const Owner = mongoose.model("Owner", ownerSchema);
export default Owner;


