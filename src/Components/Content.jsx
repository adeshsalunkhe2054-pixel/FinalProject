import React, { useContext, useEffect } from "react";
import { AppContext } from "../Context/AppContext";

const Content = () => {
  const { selectedTopic } = useContext(AppContext);

  useEffect(() => {
    console.log("Topic changed:", selectedTopic.title);
  }, [selectedTopic]);

  return (
    <div className="Content">
      <h2>{selectedTopic.title}</h2>
      <p>{selectedTopic.content}</p>
    </div>
  );
};

export default Content;