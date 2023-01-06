import React from "react";

const QuizContext = React.createContext({});

export const useQuizContext = () => {
  return React.useContext(QuizContext);
};

export default QuizContext;
