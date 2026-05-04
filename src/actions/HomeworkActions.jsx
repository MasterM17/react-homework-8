export const sayHiFromHomework = () => {
  return {
    type: "HOMEWORK",
    payload: "Hi from HOMEWORK and welcome to my app",
  };
};

export const sayByeFromHomework = () => {
  return {
    type: "HOMEWORK_BYE",
    payload: "Bye from HOMEWORK and welcome to my app",
  };
};
