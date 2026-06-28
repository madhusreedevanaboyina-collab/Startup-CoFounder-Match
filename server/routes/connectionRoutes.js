const express = require("express");
const { sendRequest } = require("../controllers/connectionController");

const router = express.Router();

// Send Connection Request
router.post("/send", sendRequest);

module.exports = router;