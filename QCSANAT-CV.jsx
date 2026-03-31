import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, CheckCircle2, XCircle, RotateCcw, Award, Check, X, AlertCircle, Baby } from 'lucide-react';

const quizData = [
  { q: "1. Le développement des oreillettes NE comprend PAS :", o: ["A. Le septum primum", "B. Le septum secundum", "C. Le septum spurium", "D. L'ostium primum", "E. Le septum interventriculaire"], a: 4 },
  { q: "2. La première anastomose veineuse s'établit entre :", o: ["A. Les veines ombilicales", "B. Les veines vitellines", "C. Les veines subcardinales", "D. Les veines supracardinales", "E. Les veines cardinales antérieures"], a: 4 },
  { q: "3. La vascularisation de l'intestin moyen est réalisée par :", o: ["A. L'artère gastrique gauche", "B. L'artère splénique", "C. L'artère mésentérique supérieure", "D. L'artère mésentérique inférieure", "E. L'artère rectale supérieure"], a: 2 },
  { q: "4. Les artères vitellines du sac vitellin sont à l'origine de la circulation artérielle :", o: ["A. De la gonade", "B. Du tractus gastro-intestinal", "C. Du rein", "D. De la moelle épinière", "E. De la glande surrénale"], a: 1 },
  { q: "5. Le système veineux vitellin NE forme PAS :", o: ["A. La veine cave inférieure", "B. La veine cave supérieure", "C. La veine mésentérique supérieure", "D. La veine porte", "E. La veine splénique"], a: 1 },
  { q: "6. Le stade pseudoglandulaire de développement des poumons se produit :", o: ["A. Entre les semaines 6 et 16", "B. Entre les semaines 16 et 28", "C. Entre les jours 26 et 6 semaines", "D. Entre les semaines 36 et la naissance", "E. Entre les semaines 28 et 36"], a: 0 },
  { q: "7. Les affirmations suivantes concernant le développement du coeur sont vraies SAUF une :", o: ["A. Le tube cardiaque primitif est subdivisé par une série de constrictions et de dilatations", "B. En commençant par l'extrémité supérieure (afférente), il y a le sinus veineux", "C. Crânialement au sinus veineux, les deux cavités suivantes sont l'oreillette primitive et le ventricule", "D. Le ventricule est séparé du bulbe du coeur par le sillon bulbo-ventriculaire", "E. Les sinus du coeur se forment par rupture du mésocarde dorsal"], a: 1 },
  { q: "8. La partie thoracique de la trachée est en rapport en arrière avec :", o: ["A. L'arc aortique", "B. L'artère carotide commune gauche", "C. Les nerfs du plexus cardiaque", "D. Le thymus", "E. L'œsophage"], a: 4 },
  { q: "9. La veine cave inférieure N'est PAS formée par :", o: ["A. Le système cardinal antérieur", "B. Le système supracardinal", "C. Le système vitellin", "D. Le système ombilical", "E. Le système subcardinal"], a: 0 },
  { q: "10. Le premier arc aortique devient :", o: ["A. L'artère carotide interne", "B. L'artère stapédienne", "C. L'artère pulmonaire", "D. L'artère maxillaire", "E. L'artère subclavière"], a: 3 },
  { q: "11. Les veines azygos ont leur origine dans :", o: ["A. Les veines cardinales antérieures", "B. Les veines subcardinales", "C. Les veines supracardinales", "D. Les veines cardinales postérieures", "E. Les veines ombilicales"], a: 2 },
  { q: "12. Après la formation définitive du coeur, la veine cave supérieure finit dans :", o: ["A. L'oreillette gauche", "B. Le ventricule gauche", "C. Le ventricule droit", "D. L'oreillette droite", "E. La veine porte"], a: 3 },
  { q: "13. Le dernier stade de développement des poumons est le stade :", o: ["A. Alvéolaire", "B. Sacculaire", "C. Embryonnaire", "D. Canaliculaire", "E. Pseudoglandulaire"], a: 0 },
  { q: "14. Le médiastin antérieur contient :", o: ["A. Les vaisseaux thoraciques internes", "B. Le péricarde", "C. Les vaisseaux pulmonaires", "D. L'aorte thoracique", "E. Les lymphonœuds latéro-péricardiques"], a: 0 },
  { q: "15. Le 4ème arc aortique devient :", o: ["A. L'artère pulmonaire", "B. La crosse aortique", "C. Le canal artériel", "D. L'artère sous-clavière droite", "E. L'artère carotide externe"], a: 1 },
  { q: "16. L'extrémité supérieure du tube cardiaque primitif est représentée par :", o: ["A. Le sinus veineux", "B. L'oreillette primitive", "C. Le ventricule primitif", "D. Le bulbe artériel", "E. Le tronc artériel"], a: 4 },
  { q: "17. La tétralogie de Fallot NE comprend PAS :", o: ["A. Une communication interventriculaire (CIV)", "B. Une sténose de l'artère pulmonaire", "C. Un défaut du septum inter-atrial embryonnaire (CIA)", "D. Une aorte à cheval sur le septum", "E. Une hypertrophie du ventricule droit"], a: 2 },
  { q: "18. La bronche lobaire supérieure droite se divise en :", o: ["A. 2 bronches segmentaires : apicale et basale", "B. 3 bronches segmentaires : apicale, ventrale (antérieure), et dorsale (postérieure)", "C. 4 bronches segmentaires", "D. 2 bronches segmentaires : médiale et latérale", "E. 3 bronches segmentaires : supérieure, moyenne et inférieure"], a: 1 },
  { q: "19. Concernant les poumons, la base du poumon droit est séparée du foie par :", o: ["A. Le péricarde", "B. La plèvre pariétale costale", "C. Le diaphragme", "D. Le péritoine", "E. L'estomac"], a: 2 },
  { q: "20. La face médiastinale du poumon droit se caractérise par :", o: ["A. L'empreinte de la crosse aortique", "B. Dans le hile, la bronche souche est en avant de l'artère pulmonaire", "C. L'empreinte du ventricule gauche", "D. L'absence de ligament pulmonaire", "E. Le passage de la veine hémi-azygos"], a: 1 }
];

export default function App() {
  const [started, setStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  const currentQuestion = quizData[currentQuestionIndex];
  const hasAnswered = answers[currentQuestionIndex] !== undefined;

  const handleStart = () => {
    setStarted(true);
    setCurrentQuestionIndex(0);
    setAnswers({});
    setShowResults(false);
  };

  const handleSelectAnswer = (optionIndex) => {
    if (hasAnswered) return;
    setAnswers(prev => ({
      ...prev,
      [currentQuestionIndex]: optionIndex
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < quizData.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setShowResults(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const calculateScore = () => {
    let score = 0;
    Object.keys(answers).forEach(index => {
      if (answers[index] === quizData[index].a) {
        score++;
      }
    });
    return score;
  };

  if (!started) {
    return (
      <div className="min-h-screen bg-orange-50/50 flex items-center justify-center p-4 text-slate-800">
        <div className="max-w-xl w-full bg-white rounded-2xl shadow-xl overflow-hidden p-8 text-center border-t-4 border-orange-500">
          <div className="w-20 h-20 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Baby size={40} />
          </div>
          <h1 className="text-3xl font-bold mb-4 text-slate-800">Module Embryologie & Anatomie</h1>
          <p className="text-slate-600 mb-6">
            Testez vos connaissances sur l'organogenèse avec ces 20 questions inédites extraites de vos notes (arcs aortiques, système veineux, stades pulmonaires...).
          </p>
          
          <div className="bg-orange-50 text-orange-800 p-4 rounded-xl text-sm mb-8 text-left flex items-start gap-3 border border-orange-100">
            <AlertCircle className="flex-shrink-0 mt-0.5" size={18} />
            <p>
              <strong>Pour aller plus loin :</strong> Des distracteurs pertinents ont été générés pour les questions ouvertes de vos notes, afin de vous offrir un QCM complet.
            </p>
          </div>

          <button
            onClick={handleStart}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg flex justify-center items-center gap-2"
          >
            Lancer le module ({quizData.length} questions)
            <ChevronRight />
          </button>
        </div>
      </div>
    );
  }

  if (showResults) {
    const score = calculateScore();
    const percentage = Math.round((score / quizData.length) * 100);

    return (
      <div className="min-h-screen bg-orange-50/50 py-8 px-4 text-slate-800">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 mb-8 text-center border-t-4 border-orange-500">
            <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award size={32} />
            </div>
            <h2 className="text-3xl font-bold mb-2">Bilan du Module</h2>
            <div className="text-6xl font-black text-orange-500 mb-4">{score} / {quizData.length}</div>
            <p className="text-lg text-slate-600 font-medium mb-8">
              Score: {percentage}% de bonnes réponses
            </p>
            <button
              onClick={handleStart}
              className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-900 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              <RotateCcw size={20} />
              Recommencer le module
            </button>
          </div>

          <div className="space-y-6">
            {quizData.map((question, qIndex) => {
              const userAnswer = answers[qIndex];
              const isCorrect = userAnswer === question.a;
              const isUnanswered = userAnswer === undefined;

              return (
                <div key={qIndex} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                  <h3 className="text-lg font-semibold mb-4 text-slate-800 flex gap-3">
                    {isCorrect ? (
                      <CheckCircle2 className="text-green-500 flex-shrink-0 mt-1" />
                    ) : (
                      <XCircle className="text-red-500 flex-shrink-0 mt-1" />
                    )}
                    <span>{question.q}</span>
                  </h3>
                  
                  <div className="space-y-2 ml-9">
                    {question.o.map((option, oIndex) => {
                      let bgColor = "bg-slate-50";
                      let borderColor = "border-slate-200";
                      let textColor = "text-slate-700";

                      if (oIndex === question.a) {
                        bgColor = "bg-green-50";
                        borderColor = "border-green-300";
                        textColor = "text-green-800 font-semibold";
                      } else if (oIndex === userAnswer && !isCorrect) {
                        bgColor = "bg-red-50";
                        borderColor = "border-red-300";
                        textColor = "text-red-800";
                      }

                      return (
                        <div key={oIndex} className={`p-3 rounded-lg border ${bgColor} ${borderColor} ${textColor} flex items-center justify-between`}>
                          <span>{option}</span>
                          {oIndex === question.a && <Check size={18} className="text-green-600" />}
                          {oIndex === userAnswer && !isCorrect && <X size={18} className="text-red-600" />}
                        </div>
                      );
                    })}
                  </div>
                  {isUnanswered && (
                    <p className="text-amber-600 mt-3 ml-9 text-sm font-medium">Question laissée sans réponse.</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  const progress = ((currentQuestionIndex + 1) / quizData.length) * 100;
  const isLastQuestion = currentQuestionIndex === quizData.length - 1;

  return (
    <div className="min-h-screen bg-orange-50/50 py-8 px-4 flex flex-col font-sans text-slate-800">
      <div className="max-w-2xl w-full mx-auto flex-1 flex flex-col">
        {/* Header / Progress */}
        <div className="mb-6">
          <div className="flex justify-between items-end mb-2">
            <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
              Question {currentQuestionIndex + 1} / {quizData.length}
            </span>
            <span className="text-sm font-medium text-slate-400">
              {Object.keys(answers).length} complétées
            </span>
          </div>
          <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-orange-500 transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex-1 flex flex-col overflow-hidden mb-6">
          <div className="p-6 sm:p-8 flex-1">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-800 mb-8 leading-snug">
              {currentQuestion.q}
            </h2>
            
            <div className="space-y-3">
              {currentQuestion.o.map((option, index) => {
                const isSelected = answers[currentQuestionIndex] === index;
                const isCorrectAnswer = currentQuestion.a === index;
                
                let buttonStyle = "border-slate-100 bg-white hover:border-slate-300 hover:bg-slate-50 text-slate-700";
                let circleStyle = "border-slate-300";
                let Icon = null;

                if (hasAnswered) {
                  if (isCorrectAnswer) {
                    buttonStyle = "border-green-500 bg-green-50 text-green-900 shadow-sm ring-1 ring-green-500";
                    circleStyle = "border-transparent bg-green-500 text-white";
                    Icon = Check;
                  } else if (isSelected && !isCorrectAnswer) {
                    buttonStyle = "border-red-500 bg-red-50 text-red-900 shadow-sm ring-1 ring-red-500";
                    circleStyle = "border-transparent bg-red-500 text-white";
                    Icon = X;
                  } else {
                    buttonStyle = "border-slate-100 bg-slate-50 text-slate-400 opacity-60";
                    circleStyle = "border-slate-200";
                  }
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleSelectAnswer(index)}
                    disabled={hasAnswered}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${buttonStyle} ${!hasAnswered ? 'cursor-pointer' : 'cursor-default'}`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${circleStyle}`}>
                          {Icon ? <Icon size={14} strokeWidth={3} /> : null}
                        </div>
                        <span className="font-medium">{option}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
            
            {hasAnswered && (
              <div className={`mt-6 p-4 rounded-lg flex items-start gap-3 ${answers[currentQuestionIndex] === currentQuestion.a ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {answers[currentQuestionIndex] === currentQuestion.a ? (
                  <>
                    <CheckCircle2 className="flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold">Bonne réponse !</p>
                    </div>
                  </>
                ) : (
                  <>
                    <XCircle className="flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold">Mauvaise réponse</p>
                      <p className="text-sm mt-1 opacity-90">La bonne réponse était l'option {String.fromCharCode(65 + currentQuestion.a)}.</p>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex justify-between items-center gap-4">
          <button
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
            className={`flex-1 flex justify-center items-center py-4 px-6 rounded-xl font-semibold transition-all ${
              currentQuestionIndex === 0 
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 shadow-sm'
            }`}
          >
            <ChevronLeft size={20} className="mr-1" />
            Précédent
          </button>
          
          <button
            onClick={handleNext}
            className={`flex-1 flex justify-center items-center py-4 px-6 rounded-xl font-semibold text-white shadow-md transition-all ${
              hasAnswered ? 'bg-orange-500 hover:bg-orange-600' : 'bg-slate-300 hover:bg-slate-400'
            }`}
          >
            {isLastQuestion ? 'Terminer' : 'Suivant'}
            {!isLastQuestion && <ChevronRight size={20} className="ml-1" />}
          </button>
        </div>
      </div>
    </div>
  );
}
