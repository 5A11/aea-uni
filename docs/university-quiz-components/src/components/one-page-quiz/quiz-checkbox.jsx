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

  return (
    <div className="my-1 flex items-center pl-4 rounded border border-gray-200 cursor-pointer hover:border-gray-400">
      <input
        id={label}
        type="checkbox"
        value={label}
        name={label}
        className="cursor-pointer w-4 h-4 text-blue-600 bg-gray-100 border-gray-300"
        checked={checked}
        onChange={handleCheckboxChange}
      />
      <label
        htmlFor={label}
        className="cursor-pointer py-4 ml-2 w-full text-sm font-medium text-light-900 dark:text-light pr-2">
        {label}
      </label>
    </div>
  );
};

export default QuizCheckbox;
