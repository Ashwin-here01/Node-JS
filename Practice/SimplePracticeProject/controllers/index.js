const { Note } = require("../models");

async function handleGetAllNotesHtml(req, res) {
  if ((await Note.findOne({})) === null) {
    return res.status(404).json({ msg: "no entries" });
  }

  const allNotes = await Note.find({});

  const html = `
  <dl>
    ${allNotes.map((note) => `<dt>${note.title}</dt> <dd>${note.description}</dd>`).join("")}
  </dl>
  `;

  return res.send(html);
}

async function handleGetAllNotes(req, res) {
  const allNotes = await Note.find({});
  return res.json(allNotes);
}

async function handleCreateNote(req, res) {
  const body = req.body;
  if (!body || !body.title || !body.description) {
    return res.status(400).json({ msg: "all fields are required" });
  }

  const result = await Note.create({
    title: body.title,
    description: body.description,
  });

  return res.status(201).json({ msg: "Success", id: result._id });
}

async function handleGetNoteById(req, res) {
  const note = await Note.findById(req.params.id);
  if (!note) return res.status(404).json({ msg: "note not found" });
  return res.status(200).json(note);
}

async function handleUpdateNoteById(req, res) {
  const body = req.body;
  if (body.title)
    await Note.findByIdAndUpdate(req.params.id, { title: body.title });
  if (body.description)
    await Note.findByIdAndUpdate(req.params.id, {
      description: body.description,
    });
  return res.status(200).json({ msg: "Success" });
}

async function handleDeleteNoteById(req, res) {
  const deletedNote = await Note.findByIdAndDelete(req.params.id);
  if (!deletedNote) return res.status(404).json({ msg: "Note not found" });
  return res.status(200).json({ title: deletedNote.title, msg: "Success" });
}

module.exports = {
  handleGetAllNotesHtml,
  handleGetAllNotes,
  handleCreateNote,
  handleGetNoteById,
  handleUpdateNoteById,
  handleDeleteNoteById,
};
