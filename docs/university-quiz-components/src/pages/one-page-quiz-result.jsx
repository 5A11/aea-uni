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
  };

  const handleQuizRetryModalYes = () => {
    dispatch({ type: QuizReducerActions.SET_SUBMIT_FALSE });
    dispatch({ type: QuizReducerActions.RESET_FORM });
    dispatch({
      type: QuizReducerActions.SET_IS_SHOW_INSTRUCTIONS_PAGE,
      payload: false,
    });
    dispatch({ type: QuizReducerActions.INCREASE_RETRY_COUNT });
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
        <div className="transform overflow-hidden rounded-lg transition-all sm:my-8 sm:w-full sm:max-w-lg shadow">
          <div className="p-4 sm:p-6 sm:pb-4">
            <div className="text-center">
              <div className="text-center">
                {badgeName && (
                  <div>
                    <h2 className="text-xl font-medium leading-6 text-dark-900 mb-4">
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
                  className={classNames(
                    "text-2xl font-medium leading-6 text-dark-900",
                    { "mt-4": badgeName }
                  )}
                  id="modal-title">
                  {data.statistics.correct} out of {data.statistics.totalScore}
                </h3>
              </div>
            </div>
          </div>
        </div>
        <div className="px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6 rounded mt-32 shadow-lg">
          <a
            href="/"
            onClick={() => {
              dispatch({ type: QuizReducerActions.RESET });
            }}
            className="mt-3 inline-flex w-full justify-center rounded-md border border-gray-300 bg-gray-900 px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-dark-800 focus:outline-none focus:ring-2 focus:ring-off-brand focus:ring-offset-2 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm">
            Done
          </a>
          <button
            type="button"
            className="mt-3 inline-flex w-full justify-center rounded-md border border-gray-300 bg-gray-900 px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-dark-800 focus:outline-none focus:ring-2 focus:ring-off-brand focus:ring-offset-2 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
            onClick={handleRetry}>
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
