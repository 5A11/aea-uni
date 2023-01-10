import React from "react";
import { useQuizContext } from "../../context/quiz-context";
import { QuizReducerActions } from "../../reducers/quiz-reducer";

const QuizCheckbox = ({ label, index, checked }) => {
  const { dispatch } = useQuizContext();

  const handleCheckboxChange = (event) => {
    const { name, checked } = event.target;
    dispatch({
      type: QuizReducerActions.UPDATE_ANSWER_CHECKBOX,
      payload: {
        index: index,
        type: "checkbox",
        data: { name, checked },
      },
    });
  };

  const id = `${label.toString().toLowerCase().split(" ").join("-")}-${index}`;

  return (
    <div className="my-2 flex items-center pl-4 rounded border-blue cursor-pointer">
      <input
        id={id}
        type="checkbox"
        value={label}
        name={label}
        className="cursor-pointer w-3 h-3 bg-gray-100 border-gray-300"
        checked={checked}
        onChange={handleCheckboxChange}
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

export default QuizCheckbox;
