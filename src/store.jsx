import { configureStore } from "@reduxjs/toolkit"; // za kreirane na prodavnicata/store
import { createLogger } from "redux-logger"; // fiskalen apart
import SayHelloReducer from "./reducers/SayHelloReducer"; // vraboteniot/prodavactor
import HomeworkReducer from "./reducers/HomeworkReducer";

const reducer = {
  //sojuz na rabotnici
  SayHelloReducer: SayHelloReducer,
  HomeworkReducer: HomeworkReducer,
};

const logger = createLogger();

export default configureStore({
  reducer: reducer,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(logger),
});
