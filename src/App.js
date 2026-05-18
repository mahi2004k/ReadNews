import React, { useState } from "react";

import Navbar from "./components/Navbar";
import News from "./components/News";
import About from "./components/About";
import Home from "./components/Home";

import "./App.css";

import LoadingBar from "react-top-loading-bar";

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

const App = () => {

  const [mode, setMode] = useState("light");

  const [title, setTitle] = useState("NewsMonkey");

  const [progress, setProgress] = useState(0);

  const toggleMode = () => {

    if (mode === "light") {

      setMode("dark");

      document.body.style.backgroundColor = "#343a39";

      document.body.style.color = "white";

    } else {

      setMode("light");

      document.body.style.backgroundColor = "white";

      document.body.style.color = "black";
    }
  };

  const pageSize = 6;

  const apiKey = process.env.REACT_APP_NEWS_API;

  return (

    <BrowserRouter>

      <Navbar
        title={title}
        mode={mode}
        toggleMode={toggleMode}
      />

      <LoadingBar
        color="#f11946"
        progress={progress}
      />

      <Routes>

        {/* HOME */}
        <Route
          exact
          path="/"
          element={<Home mode={mode} />}
        />

        {/* ABOUT */}
        <Route
          exact
          path="/about"
          element={<About />}
        />

        {/* GENERAL */}
        <Route
          exact
          path="/general"
          element={
            <News
              setProgress={setProgress}
              apiKey={apiKey}
              key="general"
              pageSize={pageSize}
              mode={mode}
              country="us"
              category="general"
            />
          }
        />

        {/* BUSINESS */}
        <Route
          exact
          path="/business"
          element={
            <News
              setProgress={setProgress}
              apiKey={apiKey}
              key="business"
              pageSize={pageSize}
              mode={mode}
              country="us"
              category="business"
            />
          }
        />

        {/* ENTERTAINMENT */}
        <Route
          exact
          path="/entertainment"
          element={
            <News
              setProgress={setProgress}
              apiKey={apiKey}
              key="entertainment"
              pageSize={pageSize}
              mode={mode}
              country="us"
              category="entertainment"
            />
          }
        />

        {/* HEALTH */}
        <Route
          exact
          path="/health"
          element={
            <News
              setProgress={setProgress}
              apiKey={apiKey}
              key="health"
              pageSize={pageSize}
              mode={mode}
              country="us"
              category="health"
            />
          }
        />

        {/* SCIENCE */}
        <Route
          exact
          path="/science"
          element={
            <News
              setProgress={setProgress}
              apiKey={apiKey}
              key="science"
              pageSize={pageSize}
              mode={mode}
              country="us"
              category="science"
            />
          }
        />

        {/* SPORTS */}
        <Route
          exact
          path="/sports"
          element={
            <News
              setProgress={setProgress}
              apiKey={apiKey}
              key="sports"
              pageSize={pageSize}
              mode={mode}
              country="us"
              category="sports"
            />
          }
        />

        {/* TECHNOLOGY */}
        <Route
          exact
          path="/technology"
          element={
            <News
              setProgress={setProgress}
              apiKey={apiKey}
              key="technology"
              pageSize={pageSize}
              mode={mode}
              country="us"
              category="technology"
            />
          }
        />

      </Routes>

    </BrowserRouter>
  );
};

export default App;