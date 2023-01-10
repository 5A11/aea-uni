import React from "react";
import { useQuizContext } from "../../context/quiz-context";
import { CheckboxAnswer } from "../../reducers/quiz-reducer";
import formatQuizTitle from "../../utils/format-quiz-title";
import QuizCheckbox from "./quiz-checkbox";
import QuizInput from "./quiz-input";
import QuizRadioButton from "./quiz-radio-button";

const QuizMultiple = ({ quiz: subQuizData, index }) => {
  const {
    state: { answers },
  } = useQuizContext();
  const { subQuestions } = subQuizData;

  return (
    <>
      {subQuestions?.map((quiz, questionIndex) => {
        return (
          <div key={questionIndex} className="admonition">
            <p
              className="admonition-title"
              dangerouslySetInnerHTML={{
                __html: formatQuizTitle(quiz.question),
              }}
            ></p>
            <div>
              {quiz.type === "radio" &&
                quiz.options.map((label, key) => (
                  <QuizRadioButton
                    label={label}
                    index={`${index}-${questionIndex}`}
                    key={key}
                  />
                ))}

              {quiz.type === "checkbox" &&
                (answers[`${index}-${questionIndex}`]?.data ?? []).map(
                  ({ name, checked }, key) => (
                    <QuizCheckbox
                      label={name}
                      index={`${index}-${questionIndex}`}
                      checked={checked}
                      key={key}
                    />
                  )
                )}

              {quiz.type === "text" && (
                <QuizInput index={`${index}-${questionIndex}`} />
              )}
            </div>
          </div>
        );
      })}
    </>
  );
};

export default QuizMultiple;
