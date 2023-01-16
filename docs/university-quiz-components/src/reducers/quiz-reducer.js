export const QuizReducerActions = {
  INCREASE_SCORE: "INCREASE_SCORE",
  DECREASE_SCORE: "DECREASE_SCORE",
  RESET_SCORE: "RESET_SCORE",
  SET_QUIZZES: "SET_QUIZZES",
  SET_CURRENT_QUIZ: "SET_CURRENT_QUIZ",
  INCREASE_QUIZ_CORRECT_SUBMIT_COUNT: "INCREASE_QUIZ_CORRECT_SUBMIT_COUNT",
  INCREASE_QUIZ_WRONG_SUBMIT_COUNT: "INCREASE_QUIZ_WRONG_SUBMIT_COUNT",
  SET_ANSWER_RADIO: "SET_ANSWER_RADIO",
  SET_ANSWER_CHECKBOX: "SET_ANSWER_CHECKBOX",
  UPDATE_ANSWER_CHECKBOX: "UPDATE_ANSWER_CHECKBOX",
  SET_ANSWER_TEXT: "SET_ANSWER_TEXT",
  RESET_FORM: "RESET_FORM",
  RESET_STATISTICS: "RESET_STATISTICS",
  SET_SUBMIT_TRUE: "SET_SUBMIT_TRUE",
  SET_SUBMIT_FALSE: "SET_SUBMIT_FALSE",
  SET_ANSWERS: "SET_ANSWERS",
  SET_IS_SHOW_INSTRUCTIONS_PAGE: "SET_IS_SHOW_INSTRUCTIONS_PAGE",
  RESET: "RESET",
  SET_TOTAL_SCORE: "SET_TOTAL_SCORE",
  INCREASE_RETRY_COUNT: "INCREASE_RETRY_COUNT",
  RESET_ANSWERS: "RESET_ANSWERS",
  SET_BADGE_NAME: "SET_BADGE_NAME",
};

const defaultState = {
  currentQuiz: {
    index: 0,
    data: {},
  },
  statistics: {
    totalScore: 0,
    score: 0,
    correct: 0,
    wrong: 0,
    retry: 0,
    badge: "",
  },
  quizzes: [],
  answers: {},
  isShowInstruction: true,
  isSubmitted: false,
};

export const quizState = { ...defaultState };

export const quizReducer = (state, action) => {
  switch (action.type) {
    case QuizReducerActions.INCREASE_SCORE: {
      return {
        ...state,
        statistics: {
          ...state.statistics,
          score: state.statistics.score + Number.parseInt(action.payload),
        },
      };
    }
    case QuizReducerActions.DECREASE_SCORE: {
      return {
        ...state,
        statistics: {
          ...state.statistics,
          score: state.statistics.score - Number.parseInt(action.payload),
        },
      };
    }
    case QuizReducerActions.SET_TOTAL_SCORE: {
      return {
        ...state,
        statistics: {
          ...state.statistics,
          totalScore: +action.payload,
        },
      };
    }
    case QuizReducerActions.SET_BADGE_NAME: {
      return {
        ...state,
        statistics: {
          ...state.statistics,
          badge: action.payload,
        },
      };
    }
    case QuizReducerActions.SET_CURRENT_QUIZ: {
      return {
        ...state,
        currentQuiz: action.payload,
      };
    }
    case QuizReducerActions.SET_QUIZZES: {
      return {
        ...state,
        quizzes: action.payload,
      };
    }
    case QuizReducerActions.INCREASE_QUIZ_CORRECT_SUBMIT_COUNT: {
      return {
        ...state,
        statistics: {
          ...state.statistics,
          correct: state.statistics.correct + 1,
        },
      };
    }
    case QuizReducerActions.INCREASE_QUIZ_WRONG_SUBMIT_COUNT: {
      return {
        ...state,
        statistics: {
          ...state.statistics,
          wrong: state.statistics.wrong + 1,
        },
      };
    }
    case QuizReducerActions.SET_ANSWERS: {
      const { index, type, data } = action.payload;
      return {
        ...state,
        answers: {
          ...state.answers,
          [index]: { type, data },
        },
      };
    }
    case QuizReducerActions.RESET_ANSWERS: {
      return {
        ...state,
        answers: {},
      };
    }
    case QuizReducerActions.UPDATE_ANSWER_CHECKBOX: {
      const { index, type, data } = action.payload;

      const checkboxOptions =
        Array.isArray(state.answers[index].data) && state.answers[index];

      const updatedData =
        checkboxOptions &&
        checkboxOptions.data.map((item) => {
          return item.name === data.name
            ? { ...item, checked: data.checked }
            : item;
        });

      return {
        ...state,
        answers: {
          ...state.answers,
          [index]: {
            type: "checkbox",
            data: updatedData,
          },
        },
      };
    }
    case QuizReducerActions.RESET_FORM: {
      return {
        ...state,
        answers: {},
      };
    }
    case QuizReducerActions.RESET_STATISTICS: {
      return {
        ...state,
        statistics: {
          ...state.statistics,
          score: 0,
          correct: 0,
          wrong: 0,
          totalScore: 0,
        },
      };
    }
    case QuizReducerActions.SET_SUBMIT_TRUE: {
      return {
        ...state,
        isSubmitted: true,
      };
    }
    case QuizReducerActions.SET_IS_SHOW_INSTRUCTIONS_PAGE: {
      return {
        ...state,
        isShowInstruction: action.payload,
      };
    }
    case QuizReducerActions.SET_SUBMIT_FALSE: {
      return {
        ...state,
        isSubmitted: false,
      };
    }
    case QuizReducerActions.RESET: {
      return {
        ...defaultState,
      };
    }
    case QuizReducerActions.INCREASE_RETRY_COUNT: {
      return {
        ...state,
        statistics: {
          ...state.statistics,
          retry: state.statistics.retry + 1,
        },
      };
    }
    default: {
      throw new Error(`No case for type ${action.type} found in Quiz Reducer.`);
    }
  }
};
