import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  sayHiFromHomework,
  sayByeFromHomework,
} from "./../actions/HomeworkActions";

export const HomeworkFunc = () => {
  const dispatch = useDispatch();
  const greeting = useSelector((state) => state.HomeworkReducer.greeting);
  const goodbye = useSelector((state) => state.HomeworkReducer.goodbye);

  useEffect(() => {
    dispatch(sayHiFromHomework());
    dispatch(sayByeFromHomework());
  }, []);

  return (
    <div id="homework-func">
      <h2> Third Homework Component: {greeting}</h2>
      <h2> Fourth Homework Component: {goodbye}</h2>
    </div>
  );
};
