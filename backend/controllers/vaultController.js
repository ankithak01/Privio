import Vault from "../models/Vault.js";

// @desc    Create a vault entry
// @route   POST /api/vault
// @access  Private
export const createVaultEntry = async (req, res, next) => {
  try {
    const { website, username, password, notes } = req.body;

    if (!website || !username || !password) {
      res.status(400);
      throw new Error("Please provide website, username, and password");
    }

    const vaultEntry = await Vault.create({
      userId: req.user._id,
      website,
      username,
      password,
      notes: notes || "",
    });

    res.status(201).json(vaultEntry);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all vault entries for logged in user
// @route   GET /api/vault
// @access  Private
export const getVaultEntries = async (req, res, next) => {
  try {
    const entries = await Vault.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json(entries);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a vault entry
// @route   PUT /api/vault/:id
// @access  Private
export const updateVaultEntry = async (req, res, next) => {
  try {
    const entry = await Vault.findOne({ _id: req.params.id, userId: req.user._id });

    if (!entry) {
      res.status(404);
      throw new Error("Vault entry not found or unauthorized");
    }

    const { website, username, password, notes } = req.body;
    entry.website = website || entry.website;
    entry.username = username || entry.username;
    entry.password = password || entry.password;
    entry.notes = notes !== undefined ? notes : entry.notes;

    const updatedEntry = await entry.save();
    res.status(200).json(updatedEntry);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a vault entry
// @route   DELETE /api/vault/:id
// @access  Private
export const deleteVaultEntry = async (req, res, next) => {
  try {
    const entry = await Vault.findOne({ _id: req.params.id, userId: req.user._id });

    if (!entry) {
      res.status(404);
      throw new Error("Vault entry not found or unauthorized");
    }

    await entry.deleteOne();
    res.status(200).json({ message: "Vault entry deleted successfully" });
  } catch (error) {
    next(error);
  }
};
