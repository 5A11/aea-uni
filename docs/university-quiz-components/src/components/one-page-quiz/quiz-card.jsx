import React, { useEffect } from "react";
import { useQuizContext } from "../../context/quiz-context";
import { QuizReducerActions } from "../../reducers/quiz-reducer";
import formatQuizTitle from "../../utils/format-quiz-title";
import QuizCheckbox from "./quiz-checkbox";
import QuizInput from "./quiz-input";
import QuizMultiple from "./quiz-multiple";
import QuizRadioButton from "./quiz-radio-button";

const QuizCard = ({ quiz, index }) => {
  const {
    dispatch,
    state: { answers },
  } = useQuizContext();

  const setCheckboxAnswers = (dispatch, index, quiz) => {
    if (answers[index]) return;
    const quizOptions = quiz.options.map((item) => ({
      name: item,
      checked: false,
    }));

    dispatch({
      type: QuizReducerActions.SET_ANSWERS,
      payload: {
        index: index,
        type: "checkbox",
        data: quizOptions,
      },
    });
  };

  useEffect(() => {
    if (quiz.type === "multiple") {
      quiz.subQuestions?.map((subQuiz, questionIndex) => {
        if (subQuiz.type === "checkbox") {
          setCheckboxAnswers(dispatch, `${index}-${questionIndex}`, subQuiz);
        }
      });
    }

    if (quiz.type === "checkbox") {
      setCheckboxAnswers(dispatch, index, quiz);
    }
  }, [quiz]);

  return (
    <>
      <div className="admonition">
        <p
          className="admonition-title"
          dangerouslySetInnerHTML={{
            __html: formatQuizTitle(quiz.question),
          }}
        ></p>

        <div>
          {quiz.type === "radio" &&
            quiz.options.map((label, key) => (
              <QuizRadioButton label={label} index={index} key={key} />
            ))}

          {quiz.type === "checkbox" &&
            (answers[index]?.data ?? []).map(({ name, checked }, key) => (
              <QuizCheckbox
                label={name}
                index={index}
                checked={checked}
                key={key}
              />
            ))}

          {quiz.type === "text" && <QuizInput index={index} />}

          {quiz.type === "multiple" && (
            <QuizMultiple quiz={quiz} index={index} />
          )}
        </div>
      </div>
    </>
  );
};

export default QuizCard;
