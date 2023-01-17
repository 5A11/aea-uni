import React, { useCallback, useEffect, useState } from "react";
import quizData from "../data/quiz-data";
import { getMinutesAndSecondsFromSeconds, quizUtil } from "../utils";
import QuizCard from "../components/one-page-quiz/quiz-card";
import { CountdownTimer } from "../components/one-page-quiz";
import { useNavigate, useParams } from "react-router-dom";
import { useQuizContext } from "../context/quiz-context";
import { QuizReducerActions } from "../reducers/quiz-reducer";
import { storeResult } from "../api/exam";
import { Badge } from "../components/one-page-quiz/constants";
import calculatePercentage from "../utils/calculate-percentage";

const OnePageQuizPage = () => {
  const [quizTime, setQuizTime] = useState({
    minutes: 0,
    seconds: 0,
  });

  const { state, dispatch } = useQuizContext();
  const { quizzes, answers, isSubmitted, isShowInstruction, statistics } =
    state;

  const updateBadgeName = (badge) => {
    dispatch({
      type: QuizReducerActions.SET_BADGE_NAME,
      payload: badge,
    });
  };

  const handleBadge = useCallback(() => {
    const percentage = calculatePercentage(
      statistics.correct,
      statistics.totalScore
    );

    switch (true) {
      case percentage === 100 && statistics.retry === 0: {
        updateBadgeName(Badge.Grandmaster);
        break;
      }
      case percentage === 100: {
        updateBadgeName(Badge.Master);
        break;
      }
      case percentage > 90: {
        updateBadgeName(Badge.Gold);
        break;
      }
      case percentage > 80: {
        updateBadgeName(Badge.Silver);
        break;
      }
      case percentage > 70: {
        updateBadgeName(Badge.Bronze);
        break;
      }
      default: {
        updateBadgeName(Badge.None);
        break;
      }
    }
  }, [statistics]);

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

  const handleSubmit = async () => {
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

    // handleBadge();
    // const apiData = { ...statistics, examId: 1 };
    // delete apiData.retry;
    // await storeResult(apiData);

    dispatch({ type: QuizReducerActions.SET_SUBMIT_TRUE });
    window.document.querySelector(".md-typeset h1").style = "display: none;";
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
    window.document.querySelector(".md-typeset h1").style = "display: block;";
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
      handleBadge();
      const apiData = { ...statistics, examId: 1 };
      delete apiData.retry;

      const storeData = async () => {
        await storeResult(apiData);
      };

      storeData();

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
          <div className="flex items-center justify-center flex-col">
            <h2 className="text-center">Instructions</h2>
            <button
              type="button"
              className="btn btn-blue"
              onClick={handleHideInstructionsPage}
            >
              Start
            </button>
          </div>
        </div>
      ) : (
        <section className="h-full">
          <div className="overflow-hidden rounded-lg transition min-w-1/3 mx-auto h-full">
            <div className="quiz_timer">
              <CountdownTimer time={quizTime} onComplete={handleTimeOut} />
            </div>
            <div className="min-h-[480px]">
              {quizzes.map((item, index) => (
                <QuizCard quiz={item} index={index} key={index} />
              ))}
            </div>
            <div className="text-center mt-10">
              <button
                type="button"
                className="btn btn-blue"
                onClick={handleSubmit}
              >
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
