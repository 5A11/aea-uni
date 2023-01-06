import React, { useReducer } from "react";
import QuizContext from "./context/quiz-context";
import OnePageQuizPage from "./pages/one-page-quiz";
import { quizReducer, quizState } from "./reducers/quiz-reducer";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import OnePageQuizResultPage from "./pages/one-page-quiz-result";

const router = createBrowserRouter([
  {
    path: "/university/exam/",
    element: <OnePageQuizPage />,
  },
  {
    path: "/university/exam/result",
    element: <OnePageQuizResultPage />,
  },
]);

const App = () => {
  const [state, dispatch] = useReducer(quizReducer, quizState);
  return (
    <QuizContext.Provider value={{ state, dispatch }}>
      <RouterProvider router={router} />
    </QuizContext.Provider>
  );
};

export default App;
