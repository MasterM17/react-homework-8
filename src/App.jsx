import React from "react";
import { HelloFunc } from "./components/HelloFunc";
import { HomeworkFunc } from "./components/HomeworkFunc";

export function App() {
  return (
    <div id="app">
      <h2>App</h2>
      <HelloFunc></HelloFunc>
      <HomeworkFunc></HomeworkFunc>
    </div>
  );
}
