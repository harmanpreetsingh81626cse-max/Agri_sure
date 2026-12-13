import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./Auth";

const savedUser = localStorage.getItem("user");

const initialUser = savedUser ? JSON.parse(savedUser) : null;

export const store = configureStore({
  reducer: {
    auth: authReducer
  },
  preloadedState: {
    auth: {
      user: initialUser
    }
  }
});

store.subscribe(() => {
  const user = store.getState().auth.user;

  if (user) {
    localStorage.setItem("user", JSON.stringify(user));
  } else {
    localStorage.removeItem("user");
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;