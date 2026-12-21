const PASSING_PERCENTAGE = 67

function isArray(value) {
  return Array.isArray(value)
}

export function validateQuizData(data) {
  if (typeof data !== 'object' || data === null || isArray(data)) return false

  if (typeof data.quizTitle !== 'string' || data.quizTitle.trim() === '') return false

  if (!isArray(data.correctAnswers) || data.correctAnswers.length === 0) return false

  if (!isArray(data.attempts) || data.attempts.length === 0) return false

  const answersLength = data.correctAnswers.length

  return data.attempts.every((attempt) =>
    typeof attempt === 'object' &&
    attempt !== null &&
    !isArray(attempt) &&
    typeof attempt.name === 'string' &&
    attempt.name.trim() !== '' &&
    isArray(attempt.answers) &&
    attempt.answers.length === answersLength
  )
}

export function calculateAttempt(attempt, correctAnswers) {
  const name = attempt.name.trim()
  let score = 0

  correctAnswers.forEach((answer, index) => {
    if (attempt.answers[index] === answer) {
      score += 1
    }
  })

  const percentage = Math.round(score / correctAnswers.length * 100)
  const passed = percentage >= PASSING_PERCENTAGE

  return {
    name,
    score,
    percentage,
    passed
  }
}

export function calculateReport(data) {
  const attempts = data.attempts.map((attempt) =>
    calculateAttempt(attempt, data.correctAnswers)
  )

  const questionCount = data.correctAnswers.length
  const participantCount = attempts.length

  const averagePercentage = Math.round(
    attempts.reduce((sum, attempt) => sum + attempt.percentage, 0) / participantCount
  )

  const passedCount = attempts.filter((attempt) => attempt.passed).length

  const best = attempts.reduce((bestAttempt, attempt) =>
    attempt.score > bestAttempt.score ? attempt : bestAttempt
  )

  return {
    quizTitle: data.quizTitle.trim(),
    questionCount,
    participantCount,
    averagePercentage,
    passedCount,
    threshold: PASSING_PERCENTAGE,
    best,
    attempts
  }
}
