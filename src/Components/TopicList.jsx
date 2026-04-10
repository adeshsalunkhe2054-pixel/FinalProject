import React, { useContext } from "react";
import { AppContext } from "../Context/AppContext";

const Topiclist = () => {
  const { notesData, setSelectedTopic } = useContext(AppContext);

  return (
    <div className="sidebar">
      {notesData.map((item, index) => (
        <button key={index} onClick={() => setSelectedTopic(item)}>
          {item.title}
        </button>
      ))}
    </div>
  );
};

export default Topiclist;