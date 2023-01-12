import React, { useReducer } from "react";
import QuizContext from "./context/quiz-context";
import { quizReducer, quizState } from "./reducers/quiz-reducer";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import OnePageQuizResultPage from "./pages/one-page-quiz-result";
import Exam from "./pages/exam";

const router = createBrowserRouter([
  {
    path: "/university/exam/",
    element: <Exam />,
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
