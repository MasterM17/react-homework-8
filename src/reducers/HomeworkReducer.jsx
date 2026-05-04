const initialState = {
  greeting: "Hi",
  goodbye: "Bye",
};

const HomeworkReducer = (state = initialState, action) => {
  switch (action.type) {
    case "HOMEWORK":
      return {
        ...state,
        greeting: action.payload,
      };
    case "HOMEWORK_BYE":
      return {
        ...state,
        goodbye: action.payload,
      };

    default:
      return state;
  }
};

export default HomeworkReducer;
