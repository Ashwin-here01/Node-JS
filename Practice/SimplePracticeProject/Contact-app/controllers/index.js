const { Contact } = require("../models");

async function handleCreateContact(req, res) {
  const body = req.body;
  if (!body || !body.name || !body.email || !body.phone) {
    return res.status(400).json({ msg: "All fields required" });
  }
  if (body.phone.length !== 10)
    return res.status(400).json({ msg: "Phone number must be 10 digits" });
  const result = await Contact.create({
    name: body.name,
    email: body.email,
    phone: body.phone,
  });
  return res.status(201).json({ msg: "Success", id: result._id });
}

async function handleGetAllContacts(req, res) {
  const allContacts = await Contact.find({});
  if (allContacts.length === 0) return res.json({ msg: "no entries" });
  return res.status(200).json(allContacts);
}

async function handleSearchByName(req, res) {
  const cont = await Contact.find({ name: req.query.name });
  if (cont.length === 0)
    return res.status(200).json({ msg: "No entries found" });
  return res.status(200).json(cont);
}

async function handleUpdatePhone(req, res) {
  if (!req.body.phone || req.body.phone.length !== 10)
    return res.status(400).json({ msg: "Give phone number with 10 digits" });
  const result = await Contact.findByIdAndUpdate(req.params.id, {
    phone: req.body.phone,
  });
  if (!result) return res.status(404).json({ msg: "Contact not found" });
  return res.status(200).json({ msg: "Success" });
}

async function handleDeleteContact(req, res) {
  const result = await Contact.findByIdAndDelete(req.params.id);
  if (!result) return res.status(404).json({ msg: "Contact not found" });
  return res.status(200).json({ name: result.name, msg: "Success" });
}

module.exports = {
  handleCreateContact,
  handleGetAllContacts,
  handleSearchByName,
  handleUpdatePhone,
  handleDeleteContact,
};
