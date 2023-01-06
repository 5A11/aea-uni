import React from "react";
import { useQuizContext } from "../../context/quiz-context";
import { QuizReducerActions } from "../../reducers/quiz-reducer";

const QuizRadioButton = ({ label, index }) => {
  const {
    dispatch,
    state: { answers },
  } = useQuizContext();

  return (
    <div className="my-1 flex items-center pl-4 rounded border border-gray-200 cursor-pointer hover:border-gray-400">
      <input
        id={`${label}-${index}`}
        type="radio"
        value={label}
        name={`quiz-radio-btn-${index}`}
        className="cursor-pointer w-4 h-4 text-blue-600 bg-gray-100 border-gray-300"
        checked={label === answers[index]?.data}
        onChange={(event) => {
          dispatch({
            type: QuizReducerActions.SET_ANSWERS,
            payload: {
              index: index,
              type: "radio",
              data: event.target.value,
            },
          });
        }}
      />
      <label
        htmlFor={`${label}-${index}`}
        className="cursor-pointer py-4 ml-2 w-full text-sm font-medium text-light-900 dark:text-light pr-2">
        {label}
      </label>
    </div>
  );
};
export default QuizRadioButton;
