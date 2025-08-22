const express = require("express");
const router = express.Router();
const Poll = require("../models/Poll");

// ✅ Create Poll
router.post("/", async (req, res) => {
  try {
    const { question, options } = req.body;
    const poll = new Poll({
      question,
      options: options.map(o => ({ text: o, votes: 0 }))
    });
    await poll.save();
    res.json(poll);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Get all polls
router.get("/", async (req, res) => {
  const polls = await Poll.find();
  res.json(polls);
});

// ✅ Vote for an option
router.put("/:pollId/vote/:optionIndex", async (req, res) => {
  try {
    const poll = await Poll.findById(req.params.pollId);
    if (!poll) return res.status(404).json({ msg: "Poll not found" });

    poll.options[req.params.optionIndex].votes += 1;
    await poll.save();
    res.json(poll);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Delete poll (optional)
router.delete("/:pollId", async (req, res) => {
  await Poll.findByIdAndDelete(req.params.pollId);
  res.json({ msg: "Poll deleted" });
});

module.exports = router;