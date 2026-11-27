const express = require("express");
const {
  handleCreateContact,
  handleGetAllContacts,
  handleSearchByName,
  handleUpdatePhone,
  handleDeleteContact,
} = require("../controllers");

const router = express.Router();

router
  .route("/")

  .get((req, res, next) => {
    if (req.query.name) {
      return next("route");
    }
    return handleGetAllContacts(req, res);
  })

  .post(handleCreateContact);

router
  .route("/:id")
  
  .delete(handleDeleteContact)
  
  .patch(handleUpdatePhone);

router.get("/", handleSearchByName);

module.exports = { router };
