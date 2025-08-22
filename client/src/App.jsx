import { useState, useEffect } from "react";
import axios from "axios";
import PollForm from "./components/PollForm";
import PollList from "./components/PollList";

function App() {
  const [polls, setPolls] = useState([]);

  const fetchPolls = async () => {
    const res = await axios.get("http://localhost:5000/polls");
    setPolls(res.data);
  };

  useEffect(() => {
    fetchPolls();
  }, []);

  return (
    <div style={{textAlign:"center"}}>
      <h1>📊 Poll Creator App</h1>
      <PollForm refreshPolls={fetchPolls} />
      <PollList polls={polls} refreshPolls={fetchPolls} />
    </div>
  );
}

export default App;
