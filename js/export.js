/**
 * Export the current QUIZ data (all rounds + questions) as a downloadable
 * JSON file, so the questions can be reused elsewhere.
 */
function exportQuizToJson() {
  const payload = {
    title: QUIZ.title,
    exportedAt: new Date().toISOString(),
    rounds: QUIZ.rounds.map((round) => ({
      id: round.id,
      kind: round.kind,
      number: round.number,
      title: round.title,
      subtitle: round.subtitle,
      questions: round.questions,
    })),
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "quiznight-questions.json";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
