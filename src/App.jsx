import React from "react";
import Navbar from "./Components/Navbar";
import Topiclist from "./Components/TopicList";
import Content from "./Components/Content";
import AppProvider from "./Context/AppContext";
import "./App.css";

function App() {
  return (
    <AppProvider>
      <Navbar />
      <div className="main">
        <Topiclist />
        <Content />
      </div>
    </AppProvider>
  );
}

export default App;