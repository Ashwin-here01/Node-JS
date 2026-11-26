const {
  handleGetAllNotesHtml,
  handleGetAllNotes,
  handleCreateNote,
  handleGetNoteById,
  handleUpdateNoteById,
  handleDeleteNoteById,
} = require("../controllers");

const express = require("express");

const router = express.Router();

router.get("/notes", handleGetAllNotesHtml);

router
  .route("/api/notes")

  .get(handleGetAllNotes)

  .post(handleCreateNote);

router
  .route("/api/notes/:id")

  .get(handleGetNoteById)

  .patch(handleUpdateNoteById)

  .delete(handleDeleteNoteById);


module.exports = router;