import { useState } from 'react';
import { destinations, quizQuestions } from '../data/destinations';

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState({});
  const [result, setResult] = useState(null);
  const [animating, setAnimating] = useState(false);

  const handleAnswer = (scoreKey) => {
    if (animating) return;
    setAnimating(true);

    const newScores = { ...scores, [scoreKey]: (scores[scoreKey] || 0) + 1 };
    setScores(newScores);

    setTimeout(() => {
      if (currentQuestion < quizQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        // Calculate result
        const destScores = destinations.map((dest) => {
          let total = 0;
          Object.entries(newScores).forEach(([key, val]) => {
            total += (dest.quizScores[key] || 0) * val;
          });
          return { dest, total };
        });
        destScores.sort((a, b) => b.total - a.total);
        setResult(destScores[0].dest);
      }
      setAnimating(false);
    }, 400);
  };

  const restart = () => {
    setCurrentQuestion(0);
    setScores({});
    setResult(null);
  };

  const getResultDescription = (dest) => {
    const descriptions = {
      'paris-1889': `Votre profil correspond parfaitement à Paris 1889 ! Vous êtes attiré(e) par l'élégance, 
        la culture et l'effervescence urbaine. La Belle Époque parisienne, avec ses monuments grandioses, 
        ses cafés littéraires et son ambiance féerique, sera pour vous une expérience inoubliable.`,
      'cretace': `L'aventure au Crétacé est faite pour vous ! Votre goût pour la nature sauvage et les expériences 
        extrêmes vous prédestine à ce voyage extraordinaire. Observer des dinosaures dans leur habitat naturel, 
        explorer des jungles primordiales… Préparez-vous pour l'aventure de votre vie !`,
      'florence-1504': `Florence 1504 est votre destination idéale ! Passionné(e) d'art, d'architecture et de culture, 
        vous serez émerveillé(e) par la Renaissance italienne. Rencontrer Michel-Ange et Léonard de Vinci, 
        explorer les ateliers des grands maîtres… Un voyage d'une richesse inestimable.`,
    };
    return descriptions[dest.id] || '';
  };

  return (
    <section className="quiz-section" id="quiz">
      <div className="container">
        <div className="animate-on-scroll">
          <h2 className="section-title">
            Trouvez votre <span className="gold-text">Destination Idéale</span>
          </h2>
          <div className="gold-line" />
          <p className="section-subtitle">
            Répondez à 4 questions et découvrez quelle époque correspond le mieux à vos envies.
          </p>
        </div>

        <div className="quiz-container animate-on-scroll delay-1">
          {!result ? (
            <>
              {/* Progress dots */}
              <div className="quiz-progress">
                {quizQuestions.map((_, i) => (
                  <div
                    key={i}
                    className={`quiz-progress-dot ${
                      i === currentQuestion ? 'active' : i < currentQuestion ? 'completed' : ''
                    }`}
                  />
                ))}
              </div>

              {/* Question */}
              <h3 className="quiz-question" key={currentQuestion}>
                {quizQuestions[currentQuestion].question}
              </h3>

              {/* Options */}
              <div className="quiz-options">
                {quizQuestions[currentQuestion].options.map((option, i) => (
                  <button
                    key={`${currentQuestion}-${i}`}
                    className="quiz-option"
                    onClick={() => handleAnswer(option.score)}
                    disabled={animating}
                  >
                    <span className="quiz-option-icon">{option.icon}</span>
                    <span>{option.text}</span>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="quiz-result">
              <div className="quiz-result-icon">
                {result.id === 'paris-1889' ? '🗼' : result.id === 'cretace' ? '🦖' : '🎨'}
              </div>
              <h3 className="quiz-result-title">{result.name}</h3>
              <div className="quiz-result-subtitle">{result.epoch} — {result.year}</div>
              <p className="quiz-result-description">{getResultDescription(result)}</p>
              <button className="quiz-restart-btn" onClick={restart}>
                ↻ Recommencer le quiz
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
