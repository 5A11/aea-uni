import { Quiz } from "../data/quiz-data";

const DEFAULT_OPTIONS_COUNT = 4;

/**
 * Shuffle array
 * @param data Array
 * @returns Shuffled array
 */
const shuffleArray = (data) => {
  const Array = [...data];
  const length = Array.length;
  let temporaryLength;
  for (temporaryLength = length - 1; temporaryLength > 0; temporaryLength--) {
    const randomLength = Math.floor(Math.random() * temporaryLength);
    const temporary = Array[temporaryLength];
    Array[temporaryLength] = Array[randomLength];
    Array[randomLength] = temporary;
  }
  return Array;
};

/**
 * Shuffle quiz options data
 * @param data Quiz data
 * @param count Random quiz options quantity
 * @returns Shuffled quiz options
 */
const shuffleQuizOptions = (data, count) => {
  const options = shuffleArray(data);
  return options.slice(0, count);
};

/**
 * Shuffle quiz data
 * @param data Quiz data
 * @param count Random quiz quantity
 * @returns Quiz data
 */
const shuffleQuiz = (data, count) => {
  const shuffledArray = shuffleArray(data);
  const shuffledQuizzesArray = shuffledArray.slice(0, count);

  const shuffledQuizOptionsArray = shuffledQuizzesArray.map((quiz) => {
    const quizObject = { ...quiz };
    if (quizObject.type !== "text" && quizObject.type !== "multiple") {
      // Remove the correct answers from the options array
      for (const item of quizObject.answer) {
        const index = quizObject.options.indexOf(item);
        if (index > -1) {
          quizObject.options.splice(index, 1);
        }
      }

      // Determine the number of options to include in the shuffled array
      const optionsCount = quizObject.optionsLimit
        ? quizObject.optionsLimit - quizObject.answer.length
        : DEFAULT_OPTIONS_COUNT - quizObject.answer.length;
      const temporaryOptions = shuffleQuizOptions(
        quizObject.options,
        Math.max(optionsCount, 1)
      );

      // Shuffle the options and correct answers together
      quizObject.options = shuffleQuizOptions(
        [...quizObject.answer, ...temporaryOptions],
        quizObject.optionsLimit ?? DEFAULT_OPTIONS_COUNT
      );
    }

    if (quizObject.type === "multiple" && quizObject.subQuestions) {
      // Shuffle the array of sub-questions
      const shuffledSubQuizzesArray = shuffleArray(quizObject.subQuestions);

      // Take the first `subQuestionsLimit` elements from the shuffled sub-questions array
      const subQuizzesArray = shuffledSubQuizzesArray.slice(
        0,
        quizObject.subQuestionsLimit
      );

      // Set the sub-questions to the shuffled and trimmed array
      quizObject.subQuestions = subQuizzesArray;

      // Map over the sub-questions and shuffle the options for each sub-question
      for (const [subQuizIndex, subQuiz] of quizObject.subQuestions.entries()) {
        // Remove the correct answers from the options array
        for (const subQuizAnswerItem of subQuiz.answer) {
          const index = subQuiz.options.indexOf(subQuizAnswerItem);
          if (index > -1) {
            subQuiz.options.splice(index, 1);
          }
        }

        // Determine the number of options to include in the shuffled array
        const optionsCount = subQuiz.optionsLimit
          ? subQuiz.optionsLimit - subQuiz.answer.length
          : DEFAULT_OPTIONS_COUNT - subQuiz.answer.length;
        const temporaryOptions = shuffleQuizOptions(
          subQuiz.options,
          Math.max(optionsCount, 1)
        );

        // Shuffle the options and correct answers together
        quizObject.subQuestions[subQuizIndex].options = shuffleQuizOptions(
          [...subQuiz.answer, ...temporaryOptions],
          quizObject.subQuestions[subQuizIndex].optionsLimit ??
            DEFAULT_OPTIONS_COUNT
        );
      }
    }
    return quizObject;
  });

  return shuffledQuizOptionsArray;
};

/**
 * Get unique categories
 * @param data Quiz[]
 * @returns number[]
 */
const getUniqueQuizCategory = (data) => {
  const category = [];
  for (const quiz of data) {
    category.push(quiz.category);
  }
  const unique = category.filter((value, index, self) => {
    return self.indexOf(value) === index;
  });
  return unique.sort((a, b) => a - b);
};

/**
 * format quiz data
 * @param data Quiz[]
 * @returns {category, data: Quiz[]}
 */
const formatQuizData = (data) => {
  const allQuiz = [];
  const categories = getUniqueQuizCategory(data);
  for (const category of categories) {
    const quizData = data.filter((quiz) => quiz.category === category);
    allQuiz.push({ category, data: quizData });
  }
  return allQuiz;
};

/**
 * get shuffle quiz data
 * @param data Quiz[]
 * @returns Quiz[]
 */
const getShuffleQuizData = (data) => {
  let quizData = [];
  const formattedQuizzes = formatQuizData(data);

  for (const quizObject of formattedQuizzes) {
    const category = quizObject.category;
    switch (category) {
      case 1: {
        const quizzes = shuffleQuiz(quizObject.data, 2);
        quizData = [...quizData, ...quizzes];

        break;
      }
      case 6: {
        const quizzes = shuffleQuiz(quizObject.data);
        quizData = [...quizData, ...quizzes];

        break;
      }
      case 7: {
        const quizzes = shuffleQuiz(quizObject.data);
        quizData = [...quizData, ...quizzes];
        break;
      }
      default: {
        const quizzes = shuffleQuiz(quizObject.data, 1);
        quizData = [...quizData, ...quizzes];
      }
    }
  }

  return shuffleQuiz(quizData);
};

export default {
  getShuffleQuizData,
};
