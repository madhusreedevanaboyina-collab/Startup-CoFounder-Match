const Connection = require("../models/Connection");

// Send Connection Request
const sendRequest = async (req, res) => {
  try {
    const { sender, receiver } = req.body;

    const existingRequest = await Connection.findOne({
      sender,
      receiver,
    });

    if (existingRequest) {
      return res.status(400).json({
        message: "Request already sent",
      });
    }

    const newRequest = new Connection({
      sender,
      receiver,
    });

    await newRequest.save();

    res.status(201).json({
      message: "Connection Request Sent Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  sendRequest,
};