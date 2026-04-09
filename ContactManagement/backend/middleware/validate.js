const Joi = require("joi");
exports.contactValidation = (req, res, next) => {
  const data = {
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phone,
  };

  const schema = Joi.object({
    name: Joi.string().required(),
    email: Joi.string().email().required(),
    phone: Joi.string().required(),
  });

  const { error } = schema.validate(data);

  if (error) {
    return res.status(400).json({ message: error.message });
  }

  next();
};