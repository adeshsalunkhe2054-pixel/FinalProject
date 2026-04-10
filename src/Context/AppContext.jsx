import React, { createContext, useState } from "react";
import notesData from "../Notes/NotesData";

export const AppContext = createContext();

const AppProvider = ({ children }) => {
  const [selectedTopic, setSelectedTopic] = useState(notesData[0]);

  return (
    <AppContext.Provider value={{ selectedTopic, setSelectedTopic, notesData }}>{children}</AppContext.Provider>
  );
};

export default AppProvider;