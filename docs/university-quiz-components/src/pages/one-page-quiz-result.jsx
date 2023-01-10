import React, { useCallback, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { QuizReducerActions, quizState } from "../reducers/quiz-reducer";
import QuizRetryModal from "../components/one-page-quiz/quiz-retry-modal";
import { useQuizContext } from "../context/quiz-context";
import calculatePercentage from "../utils/calculate-percentage";
import { Badge } from "../components/one-page-quiz/constants";
import { getBadge } from "../components/one-page-quiz/get-badge";
import classNames from "classnames";

const OnePageQuizResultPage = () => {
  const [data, setData] = useState(quizState);
  const [quizRetryModal, setQuizRetryModal] = useState(false);
  const [badgeName, setBadgeName] = useState(Badge.None);

  const { dispatch } = useQuizContext();

  const location = useLocation();
  const navigate = useNavigate();

  const handleRetry = () => {
    setQuizRetryModal(true);
    dispatch({ type: QuizReducerActions.RESET_ANSWERS });
    dispatch({
      type: QuizReducerActions.SET_QUIZZES,
      payload: [],
    });
    dispatch({
      type: QuizReducerActions.RESET_STATISTICS,
      payload: [],
    });
  };

  const handleQuizRetryModalYes = () => {
    dispatch({ type: QuizReducerActions.SET_SUBMIT_FALSE });
    dispatch({ type: QuizReducerActions.RESET_FORM });
    dispatch({
      type: QuizReducerActions.SET_IS_SHOW_INSTRUCTIONS_PAGE,
      payload: false,
    });
    dispatch({ type: QuizReducerActions.INCREASE_RETRY_COUNT });
    window.document.querySelector(".md-typeset h1").style = "display: block;";
    navigate(`/university/exam/`);
  };

  const handleBadge = useCallback(() => {
    const percentage = calculatePercentage(
      data.statistics.correct,
      data.statistics.totalScore
    );

    switch (true) {
      case percentage === 100 && data.statistics.retry === 0: {
        setBadgeName(Badge.Grandmaster);
        break;
      }
      case percentage === 100: {
        setBadgeName(Badge.Master);
        break;
      }
      case percentage > 90: {
        setBadgeName(Badge.Gold);
        break;
      }
      case percentage > 80: {
        setBadgeName(Badge.Silver);
        break;
      }
      case percentage > 70: {
        setBadgeName(Badge.Bronze);
        break;
      }
      default: {
        setBadgeName(Badge.None);
        break;
      }
    }
  }, [data]);

  useEffect(() => {
    if (!location.state) {
      navigate(`/university/exam/`, { replace: true });
    }
  }, []);

  useEffect(() => {
    setData(location?.state?.data);
  }, [location.state]);

  useEffect(() => {
    handleBadge();
  }, [data]);

  return (
    <>
      <div className="flex flex-col justify-center items-center h-full">
        <div className="transform overflow-hidden rounded-lg transition-all sm:my-8 sm:w-full sm:max-w-lg shadow-sm">
          <div className="p-4 sm:p-6 sm:pb-4">
            <div className="text-center">
              <div className="text-center">
                {badgeName && (
                  <div>
                    <h2 className="!mb-4 !mt-0">
                      You received a {badgeName} badge!
                    </h2>
                    <img
                      src={getBadge(badgeName)}
                      alt={`${badgeName} badge icon`}
                      className="mx-auto max-h-[150px] max-w-[150px] w-full"
                    />
                  </div>
                )}
                <h3
                  className={classNames({ "!mt-4": badgeName })}
                  id="modal-title"
                >
                  {data.statistics.correct} out of {data.statistics.totalScore}
                </h3>
              </div>
            </div>
          </div>
        </div>
        <div className="px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6 rounded shadow-sm">
          <a
            href="/"
            onClick={() => {
              dispatch({ type: QuizReducerActions.RESET });
            }}
            className="btn btn-blue !ml-3 !text-white"
          >
            Done
          </a>
          <button type="button" className="btn btn-blue" onClick={handleRetry}>
            Retry
          </button>
        </div>
      </div>
      <QuizRetryModal
        open={quizRetryModal}
        setOpen={setQuizRetryModal}
        handleYes={handleQuizRetryModalYes}
      />
    </>
  );
};

export default OnePageQuizResultPage;
