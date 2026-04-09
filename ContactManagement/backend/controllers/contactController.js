const Contact = require("../models/Contact");

exports.createContact = async (req, res, next) => {
  try {
    const contact = await Contact.create({
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone,
      address: req.body.address,
      userId: req.user.id,
      image: req.file?.path || "",
    });

    res.json(contact);
  } catch (err) {
    next(err);
  }
};

exports.getContactById = async (req, res, next) => {
  try {
    const contact = await Contact.findOne({ _id: req.params.id, userId: req.user.id });
    if (!contact) return res.status(404).json({ message: "Contact not found" });
    res.json(contact);
  } catch (err) {
    next(err);
  }
};

exports.getContactCount = async (req, res, next) => {
  try {
    const count = await Contact.countDocuments({ userId: req.user.id });
    res.json({ count });
  } catch (err) {
    next(err);
  }
};

exports.getContacts = async (req, res, next) => {
  try {
    const { search = "", page = 1, limit = 10, fav } = req.query;

    const query = {
      userId: req.user.id,
      name: { $regex: search, $options: "i" },
    };

    if (fav === "true") query.isFavourite = true;

    const contacts = await Contact.find(query)
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    const total = await Contact.countDocuments(query);

    res.json({ contacts, total });
  } catch (err) {
    next(err);
  }
};

exports.updateContact = async (req, res, next) => {
  try {
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name,
        email: req.body.email,
        phone: req.body.phone,
        address: req.body.address,
        ...(req.file && { image: req.file.path }),
      },
      { new: true }
    );

    res.json(contact);
  } catch (err) {
    next(err);
  }
};

exports.deleteContact = async (req, res, next) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    next(err);
  }
};

exports.toggleFavourite = async (req, res, next) => {
  try {
    const contact = await Contact.findById(req.params.id);
    contact.isFavourite = !contact.isFavourite;
    await contact.save();
    res.json(contact);
  } catch (err) {
    next(err);
  }
};