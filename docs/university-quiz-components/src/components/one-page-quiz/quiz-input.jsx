import React from "react";
import { useQuizContext } from "../../context/quiz-context";
import { QuizReducerActions } from "../../reducers/quiz-reducer";

const QuizInput = ({ index }) => {
  const {
    state: { answers },
    dispatch,
  } = useQuizContext();

  return (
    <div className="my-2 flex items-center rounded border-blue cursor-pointer">
      <textarea
        name="quiz-input"
        spellCheck="false"
        rows={4}
        cols={50}
        className="w-full p-2 text-dark-900 bg-transparent text-xsm"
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
