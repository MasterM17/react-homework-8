export const sayHello = () => { //!<---- Action creator
  return {
    type: "SAY_HELLO",
    payload: "Hi and welcome to my app",  //!<---- Action
  };
};

export const sayBye = () => {
  //!<---- Action creator
  return {
    type: "SAY_BYE",
    payload: "Bye from my app", //!<---- Action
  };
};
