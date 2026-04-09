const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");
const { contactValidation } = require("../middleware/validate");

const {
  createContact,
  getContacts,
  getContactById,
  getContactCount,
  updateContact,
  deleteContact,
  toggleFavourite,
} = require("../controllers/contactController");

router.post("/", protect, upload.single("image"), contactValidation, createContact);
router.get("/", protect, getContacts);
router.get("/count", protect, getContactCount);
router.get("/:id", protect, getContactById);
router.put("/:id", protect, upload.single("image"), updateContact);
router.delete("/:id", protect, deleteContact);
router.patch("/:id/fav", protect, toggleFavourite);

module.exports = router;