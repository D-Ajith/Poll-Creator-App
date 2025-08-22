import axios from "axios";

export default function PollList({ polls, refreshPolls }) {
  const vote = async (pollId, index) => {
    await axios.put(`http://localhost:5000/polls/${pollId}/vote/${index}`);
    refreshPolls();
  };

  // ✅ Delete poll function
  const deletePoll = async (pollId) => {
    try {
      await axios.delete(`http://localhost:5000/polls/${pollId}`);
      refreshPolls(); // refresh the list after delete
    } catch (err) {
      console.error("Error deleting poll:", err);
    }
  };

  return (
    <div style={{textAlign:"left"}}>
      {polls.map((poll) => (
        <div
          key={poll._id}
          style={{
            border: "1px solid gray",
            padding: "10px",
            margin: "10px"
          }}
        >
          <h3>{poll.question}</h3>

          {poll.options.map((opt, i) => {
            const totalVotes = poll.options.reduce(
              (sum, o) => sum + o.votes,
              0
            );
            const percentage = totalVotes
              ? ((opt.votes / totalVotes) * 100).toFixed(1)
              : 0;

            return (
              <div key={i}>
                <button onClick={() => vote(poll._id, i)}>{opt.text}</button>
                <span>
                  {" "}
                  Votes: {opt.votes} ({percentage}%)
                </span>
              </div>
            );
          })}

          {/* ✅ Delete button */}
          <button
            onClick={() => deletePoll(poll._id)}
            style={{ marginTop: "10px", color: "red" }}
          >
            Delete Poll
          </button>
        </div>
      ))}
    </div>
  );
}
