import React from "react";
import { useQuizContext } from "../../context/quiz-context";
import { QuizReducerActions } from "../../reducers/quiz-reducer";

const QuizInput = ({ index }) => {
  const {
    state: { answers },
    dispatch,
  } = useQuizContext();

  return (
    <div className="my-1 flex items-center rounded border border-gray-200 dark:border-gray-700 cursor-pointer">
      <textarea
        name="quiz-input"
        spellCheck="false"
        rows={4}
        cols={50}
        className="w-full p-2 text-dark-800"
        value={answers[index]?.data ?? ""}
        onChange={(event) => {
          dispatch({
            type: QuizReducerActions.SET_ANSWERS,
            payload: {
              index: index,
              type: "text",
              data: event.target.value,
            },
          });
        }}
      />
    </div>
  );
};

export default QuizInput;
