import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { sayHello, sayBye } from "./../actions/SayHelloActions";

export const HelloFunc = () => {
  const dispatch = useDispatch();
  const greeting = useSelector((state) => state.SayHelloReducer.greeting);
  const goodbye = useSelector((state) => state.SayHelloReducer.goodbye);

  useEffect(() => {
    dispatch(sayHello());
    dispatch(sayBye());
  }, []);

  return (
    <div id="hello-func">
      <h2>Functional Component: {greeting}</h2>
      <h2>Second Functional Component: {goodbye}</h2>
    </div>
  );
};
