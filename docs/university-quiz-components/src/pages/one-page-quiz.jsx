import React, { useEffect, useState } from "react";
import quizData from "../data/quiz-data";
import { getMinutesAndSecondsFromSeconds, quizUtil } from "../utils";
import QuizCard from "../components/one-page-quiz/quiz-card";
import { CountdownTimer } from "../components/one-page-quiz";
import { useNavigate, useParams } from "react-router-dom";
import { useQuizContext } from "../context/quiz-context";
import { QuizReducerActions } from "../reducers/quiz-reducer";

const OnePageQuizPage = () => {
  const [quizTime, setQuizTime] = useState({
    minutes: 0,
    seconds: 0,
  });

  const { state, dispatch } = useQuizContext();
  const { quizzes, answers, isSubmitted, isShowInstruction } = state;

  const navigate = useNavigate();

  const getAnswerItems = (index) => {
    const splitedIndex = index.toString().split("-");
    const quiz =
      splitedIndex.length > 1
        ? quizzes[+splitedIndex[0]].subQuestions[+splitedIndex[1]]
        : quizzes[+splitedIndex[0]];

    return new Set(quiz.answer.map((item) => item.toLowerCase()));
  };

  const getCurrentQuizScore = (index) => {
    const splitedIndex = index.toString().split("-");
    const quiz =
      splitedIndex.length > 1
        ? quizzes[+splitedIndex[0]].subQuestions[+splitedIndex[1]]
        : quizzes[+splitedIndex[0]];

    return typeof quiz.score === "number" ? quiz.score : 1; // default value.
  };

  const handleSubmit = () => {
    const answersKeys = Object.keys(answers);

    for (const answerIndex of answersKeys) {
      switch (answers[answerIndex].type) {
        case "text": {
          const lowercaseAnswers = getAnswerItems(answerIndex);
          if (
            lowercaseAnswers.has(answers[answerIndex].data.toLowerCase().trim())
          ) {
            updateCorrectAnswerCount();
            const currentQuizScore = getCurrentQuizScore(answerIndex);
            increaseScore(currentQuizScore);
          } else {
            updateWrongAnswerCount();
          }
          break;
        }

        case "radio": {
          const lowercaseAnswers = getAnswerItems(answerIndex);
          if (
            lowercaseAnswers.has(answers[answerIndex].data.toLowerCase().trim())
          ) {
            updateCorrectAnswerCount();
            const currentQuizScore = getCurrentQuizScore(answerIndex);
            increaseScore(currentQuizScore);
          } else {
            updateWrongAnswerCount();
          }
          break;
        }

        case "checkbox": {
          const selectedAnswerArray = answers[answerIndex].data.filter(
            (item) => item.checked
          );

          const lowercaseAnswers = getAnswerItems(answerIndex);

          for (const selectedAnswerItem of selectedAnswerArray) {
            if (lowercaseAnswers.has(selectedAnswerItem.name.toLowerCase())) {
              increaseScore(1);
              updateCorrectAnswerCount();
            } else {
              decreaseScore(1);
              updateWrongAnswerCount();
            }
          }
          break;
        }

        default: {
          break;
        }
      }
    }

    dispatch({ type: QuizReducerActions.SET_SUBMIT_TRUE });
  };

  const handleTimeOut = () => handleSubmit();

  const updateCorrectAnswerCount = () =>
    dispatch({ type: QuizReducerActions.INCREASE_QUIZ_CORRECT_SUBMIT_COUNT });

  const updateWrongAnswerCount = () =>
    dispatch({ type: QuizReducerActions.INCREASE_QUIZ_WRONG_SUBMIT_COUNT });

  const increaseScore = (scoreNumber) => {
    dispatch({
      type: QuizReducerActions.INCREASE_SCORE,
      payload: scoreNumber,
    });
  };

  const decreaseScore = (scoreNumber) => {
    dispatch({
      type: QuizReducerActions.DECREASE_SCORE,
      payload: scoreNumber,
    });
  };

  const handleHideInstructionsPage = () => {
    dispatch({
      type: QuizReducerActions.SET_IS_SHOW_INSTRUCTIONS_PAGE,
      payload: false,
    });
  };

  useEffect(() => {
    const data = quizUtil.getShuffleQuizData(quizData);
    let quizTime = 0;
    for (const currentValue of data) {
      quizTime += currentValue.time;
    }

    setQuizTime(getMinutesAndSecondsFromSeconds(quizTime));

    dispatch({
      type: QuizReducerActions.SET_QUIZZES,
      payload: data,
    });

    let totalScore = 0;

    const calculateScore = (quiz) => {
      return typeof quiz.score === "number" ? +quiz.score : quiz.answer.length;
    };

    for (const item of data) {
      if (item.type === "multiple") {
        if (item.subQuestions) {
          for (const subQuizItem of item.subQuestions) {
            totalScore += calculateScore(subQuizItem);
          }
        }
      } else {
        totalScore += calculateScore(item);
      }
    }

    dispatch({
      type: QuizReducerActions.SET_TOTAL_SCORE,
      payload: totalScore,
    });
  }, []);

  useEffect(() => {
    if (isSubmitted) {
      navigate(`/university/exam/result`, {
        state: {
          data: state,
        },
      });
    }
  }, [isSubmitted]);

  // useEffect(() => {
  //   dispatch({
  //     type: QuizReducerActions.SET_IS_SHOW_INSTRUCTIONS_PAGE,
  //     payload: true,
  //   });
  // }, []);

  useEffect(() => {
    // eslint-disable-next-line no-console
    console.log(`===state===`, state);
  }, [state]);

  return (
    <>
      {isShowInstruction ? (
        <div className="w-full flex items-center justify-center h-full">
          <div>
            <h2 className="text-center">Instructions</h2>
            <button
              className="inline-flex w-full justify-center rounded-md border border-transparent bg-brand px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-off-brand focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2 sm:ml-3 sm:w-auto sm:text-sm mt-3 min-w-[180px]"
              onClick={handleHideInstructionsPage}>
              Start
            </button>
          </div>
        </div>
      ) : (
        <section className="h-full py-4">
          <div className="overflow-hidden rounded-lg shadow transition hover:shadow-lg min-w-1/3 max-w-11/12 mx-auto py-4 h-full">
            <div className="flex justify-end items-center">
              <CountdownTimer time={quizTime} onComplete={handleTimeOut} />
            </div>
            <div className="min-h-[480px]">
              {quizzes.map((item, index) => (
                <QuizCard quiz={item} index={index} key={index} />
              ))}
            </div>
            <div className="text-center mt-4">
              <button
                type="button"
                className="inline-block rounded border border-brand bg-off-brand text-center py-3 text-sm font-medium text-white hover:bg-brand focus:outline-none focus:ring active:text-brand shadow hover:shadow-lg disabled:bg-gray-400 disabled:hover:bg-gray-400 disabled:border-gray-400 disabled:text-black font-medium disabled:cursor-not-allowed mx-4 w-28"
                onClick={handleSubmit}>
                Submit
              </button>
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default OnePageQuizPage;
