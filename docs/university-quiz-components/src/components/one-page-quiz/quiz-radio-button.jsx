import React from "react";
import { useQuizContext } from "../../context/quiz-context";
import { QuizReducerActions } from "../../reducers/quiz-reducer";

const QuizRadioButton = ({ label, index }) => {
  const {
    dispatch,
    state: { answers },
  } = useQuizContext();

  const id = `${label.toString().toLowerCase().split(" ").join("-")}-${index}`;

  return (
    <div className="my-2 flex items-center pl-4 rounded border-blue cursor-pointer">
      <input
        id={id}
        type="radio"
        value={label}
        name={`quiz-radio-btn-${index}`}
        className="cursor-pointer w-3 h-3 bg-gray-100 border-gray-300"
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
        htmlFor={id}
        className="cursor-pointer py-2 ml-2 w-full font-medium pr-2 text-xsm"
      >
        {label}
      </label>
    </div>
  );
};
export default QuizRadioButton;
