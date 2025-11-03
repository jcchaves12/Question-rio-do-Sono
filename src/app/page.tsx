'use client'

import { useState, useEffect } from 'react'
import { Moon, Clock, Bed, Coffee, Smartphone, Brain, Stethoscope, ArrowRight, RotateCcw, BarChart3, User, Calendar, Zap, AlertTriangle, Heart, Timer, CheckCircle, AlertCircle, XCircle } from 'lucide-react'

interface Question {
  id: number
  question: string
  options: { text: string; points: number }[]
  isDemographic?: boolean
}

interface Result {
  score: number
  title: string
  message: string
  color: string
  bgColor: string
  whatsappLink?: string
  icon: string
}

const questions: Question[] = [
  {
    id: 1,
    question: "Qual é a sua faixa de idade?",
    options: [
      { text: "Menos de 25 anos", points: 0 },
      { text: "25 a 39 anos", points: 0 },
      { text: "40 a 59 anos", points: 0 },
      { text: "60 anos ou mais", points: 0 }
    ],
    isDemographic: true
  },
  {
    id: 2,
    question: "Você se identifica como:",
    options: [
      { text: "Mulher", points: 0 },
      { text: "Homem", points: 0 },
      { text: "Prefiro não informar / outro", points: 0 }
    ],
    isDemographic: true
  },
  {
    id: 3,
    question: "Quando você deita pra dormir, o sono vem fácil ou fica fugindo?",
    options: [
      { text: "Pego no sono rapidinho", points: 0 },
      { text: "Demoro um pouco, mas vai", points: 1 },
      { text: "Demoro mais de meia hora", points: 2 },
      { text: "Fico virando na cama sem parar", points: 3 }
    ]
  },
  {
    id: 4,
    question: "Mesmo dormindo bastante, você acorda cansado(a)?",
    options: [
      { text: "Não, acordo bem", points: 0 },
      { text: "Às vezes", points: 1 },
      { text: "Quase sempre", points: 2 },
      { text: "Sempre acordo exausto(a)", points: 3 }
    ]
  },
  {
    id: 5,
    question: "Você acorda várias vezes à noite, tipo o sono picotado?",
    options: [
      { text: "Raramente", points: 0 },
      { text: "Às vezes", points: 1 },
      { text: "Frequentemente", points: 2 },
      { text: "Quase toda noite", points: 3 }
    ]
  },
  {
    id: 6,
    question: "Seu cérebro desliga fácil ou você fica pensando mil coisas na cama?",
    options: [
      { text: "Desligo fácil", points: 0 },
      { text: "Penso um pouco", points: 1 },
      { text: "Penso demais", points: 2 },
      { text: "Minha cabeça não para nunca", points: 3 }
    ]
  },
  {
    id: 7,
    question: "Você ronca ou alguém já disse que você para de respirar dormindo?",
    options: [
      { text: "Nunca", points: 0 },
      { text: "Raramente", points: 1 },
      { text: "Às vezes", points: 2 },
      { text: "Frequentemente / todo dia", points: 3 }
    ]
  },
  {
    id: 8,
    question: "Seu celular é a última coisa que você vê antes de dormir?",
    options: [
      { text: "Não, largo antes de deitar", points: 0 },
      { text: "Às vezes sim", points: 1 },
      { text: "Quase sempre", points: 2 },
      { text: "Sempre tô no celular até apagar", points: 3 }
    ]
  },
  {
    id: 9,
    question: "Você sente sono em horários aleatórios do dia (tipo no trabalho, dirigindo ou estudando)?",
    options: [
      { text: "Nunca", points: 0 },
      { text: "Às vezes", points: 1 },
      { text: "Frequentemente", points: 2 },
      { text: "Sempre", points: 3 }
    ]
  },
  {
    id: 10,
    question: "Sua rotina de sono tem horário certo ou cada dia é de um jeito?",
    options: [
      { text: "Durmo e acordo quase sempre nos mesmos horários", points: 0 },
      { text: "Pequenas variações", points: 1 },
      { text: "Bagunçada", points: 2 },
      { text: "Totalmente sem rotina", points: 3 }
    ]
  },
  {
    id: 11,
    question: "Nos últimos dias, você dormiu bem ou acordou mais irritado(a) e ansioso(a)?",
    options: [
      { text: "Tô bem equilibrado(a)", points: 0 },
      { text: "Um pouco irritado(a)", points: 1 },
      { text: "Irritado(a) e ansioso(a)", points: 2 },
      { text: "De mau humor e esgotado(a) quase todo dia", points: 3 }
    ]
  },
  {
    id: 12,
    question: "Você costuma tomar café, álcool ou energético à noite?",
    options: [
      { text: "Nunca", points: 0 },
      { text: "Às vezes", points: 1 },
      { text: "Frequentemente", points: 2 },
      { text: "Sempre", points: 3 }
    ]
  },
  {
    id: 13,
    question: "Você sente que dorme, mas não descansa de verdade?",
    options: [
      { text: "Sempre acordo bem", points: 0 },
      { text: "Às vezes sim", points: 1 },
      { text: "Quase nunca", points: 2 },
      { text: "Nunca", points: 3 }
    ]
  },
  {
    id: 14,
    question: "Quando pensa no seu sono, sente que ele te ajuda ou te atrapalha na vida?",
    options: [
      { text: "Me ajuda — recarrega minhas energias", points: 0 },
      { text: "Nem sempre", points: 1 },
      { text: "Geralmente me atrapalha", points: 2 },
      { text: "Tá piorando minha rotina e meu humor", points: 3 }
    ]
  },
  {
    id: 15,
    question: "Você usa algum remédio para dormir?",
    options: [
      { text: "Não uso", points: 0 },
      { text: "Já usei, mas parei", points: 1 },
      { text: "Sim, uso há menos de 4 semanas", points: 2 },
      { text: "Sim, uso há mais de 4 semanas", points: 3 }
    ]
  },
  {
    id: 16,
    question: "Você costuma acordar no meio da noite pra ir ao banheiro ou comer alguma coisa?",
    options: [
      { text: "Quase nunca", points: 0 },
      { text: "Às vezes", points: 1 },
      { text: "Quase toda noite", points: 2 },
      { text: "Toda noite", points: 3 }
    ]
  },
  {
    id: 17,
    question: "Quando isso acontece, você consegue voltar a dormir fácil?",
    options: [
      { text: "Volto a dormir rapidinho", points: 0 },
      { text: "Demoro um pouco", points: 1 },
      { text: "Demoro mais de 30 minutos", points: 2 },
      { text: "Às vezes nem volto a dormir", points: 3 }
    ]
  }
]

const getResult = (score: number): Result => {
  const sleepGrade = Math.max(0, Math.round(((45 - score) / 45) * 100))
  
  if (sleepGrade >= 85) {
    return {
      score: sleepGrade,
      title: "Seu sono é seu superpoder.",
      message: "Seu corpo sabe descansar. Você acorda leve e pronto(a) pra viver. Continue protegendo suas noites — o descanso é o seu maior aliado.",
      color: "from-cyan-400 to-blue-500",
      bgColor: "from-cyan-50 to-blue-50",
      icon: "healthy"
    }
  } else if (sleepGrade >= 65 && sleepGrade < 85) {
    return {
      score: sleepGrade,
      title: "Seu corpo pede mais constância.",
      message: "Às vezes você dorme bem, outras nem tanto. Seu relógio biológico anda meio confuso — pequenas rotinas podem transformar suas noites.",
      color: "from-yellow-400 to-amber-500",
      bgColor: "from-yellow-50 to-amber-50",
      whatsappLink: "https://wa.me/5521974667367?text=Olá,%20quero%20melhorar%20meus%20hábitos%20de%20sono.",
      icon: "irregular"
    }
  } else if (sleepGrade >= 40 && sleepGrade < 65) {
    return {
      score: sleepGrade,
      title: "Seu descanso está no limite.",
      message: "O sono não está cumprindo seu papel. Pode haver ansiedade, apneia leve ou estresse em excesso. É hora de reorganizar hábitos e, se persistir, pedir ajuda.",
      color: "from-orange-400 to-red-500",
      bgColor: "from-orange-50 to-red-50",
      whatsappLink: "https://wa.me/5521974667367?text=Olá,%20meu%20teste%20mostrou%20sono%20em%20alerta,%20quero%20entender%20melhor.",
      icon: "alert"
    }
  } else {
    return {
      score: sleepGrade,
      title: "Seu corpo está pedindo socorro.",
      message: "Dormir deixou de ser reparador. Cansaço, irritação e uso frequente de remédios indicam que é hora de procurar ajuda profissional.",
      color: "from-red-500 to-rose-600",
      bgColor: "from-red-50 to-rose-50",
      whatsappLink: "https://wa.me/5521974667367?text=Olá,%20meu%20teste%20mostrou%20sono%20em%20risco,%20quero%20agendar%20uma%20avaliação.",
      icon: "risk"
    }
  }
}

export default function SleepQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [showResult, setShowResult] = useState(false)
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [showWelcome, setShowWelcome] = useState(true)
  const [showMedicationWarning, setShowMedicationWarning] = useState(false)

  const startQuiz = () => {
    setShowWelcome(false)
  }

  const handleAnswer = (points: number) => {
    setSelectedOption(points)
    
    // Mostrar aviso se usar medicação há mais de 4 semanas (pergunta 15, opção 3 pontos)
    if (currentQuestion === 14 && points === 3) {
      setShowMedicationWarning(true)
    }
  }

  const handleNext = () => {
    if (selectedOption === null) return

    const newAnswers = [...answers]
    newAnswers[currentQuestion] = selectedOption

    setAnswers(newAnswers)
    setSelectedOption(null)
    setShowMedicationWarning(false)

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      // Calcular pontuação das perguntas 3-17 (índices 2-16)
      const sleepQuestionAnswers = newAnswers.slice(2, 17)
      const totalScore = sleepQuestionAnswers.reduce((sum, score) => sum + score, 0)
      setShowResult(true)
    }
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setAnswers([])
    setShowResult(false)
    setSelectedOption(null)
    setShowWelcome(true)
    setShowMedicationWarning(false)
  }

  // Tela de boas-vindas
  if (showWelcome) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl">
          <div className="bg-gradient-to-br from-blue-50 to-amber-50 rounded-3xl shadow-2xl p-8 md:p-12 text-center">
            <div className="mb-8">
              <div className="flex items-center justify-center gap-4 mb-6">
                <Moon className="w-16 h-16 text-blue-600 animate-bounce" />
                <Bed className="w-16 h-16 text-amber-600 animate-pulse" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
                Seu sono anda bem ou te deixou no modo zumbi?
              </h1>
              <p className="text-lg md:text-xl text-slate-600 leading-relaxed mb-6">
                Descubra em 2 minutos como anda o seu sono!<br />
                Este teste combina instrumentos científicos (ISI, PSQI, ESS, SCI e STOP-Bang) com linguagem acessível.<br />
                No final, você recebe uma Nota do Sono e vê sua posição na Escala EVA do Sono.<br />
                Se quiser entender seu resultado, converse com a <strong>Plataforma do Sono</strong>.
              </p>
            </div>

            <div className="bg-white/70 rounded-2xl p-6 mb-8">
              <h3 className="text-xl font-semibold text-slate-800 mb-4">Vamos começar!</h3>
              <div className="grid md:grid-cols-3 gap-4 text-sm text-slate-700">
                <div className="flex items-center gap-2">
                  <User className="w-6 h-6 text-blue-600" />
                  <span>Perfil</span>
                </div>
                <div className="flex items-center gap-2">
                  <Moon className="w-6 h-6 text-purple-600" />
                  <span>Sobre o seu sono</span>
                </div>
                <div className="flex items-center gap-2">
                  <Stethoscope className="w-6 h-6 text-green-600" />
                  <span>Aspectos clínicos</span>
                </div>
              </div>
            </div>

            <button
              onClick={startQuiz}
              className="bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 hover:scale-105 shadow-lg flex items-center gap-3 mx-auto"
            >
              Começar Teste
              <ArrowRight className="w-5 h-5" />
            </button>

            <div className="mt-6 text-sm text-slate-500">
              <Clock className="w-4 h-4 inline mr-1" />
              Tempo estimado: 2 minutos • 17 perguntas
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Calcular pontuação das perguntas sobre sono (3-17)
  const sleepAnswers = answers.slice(2, 17)
  const totalScore = sleepAnswers.reduce((sum, score) => sum + score, 0)
  const result = getResult(totalScore)

  // Tela de resultado
  if (showResult) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 flex items-center justify-center p-4">
        <div className="w-full max-w-3xl">
          <div className={`bg-gradient-to-br ${result.bgColor} rounded-3xl shadow-2xl p-8 md:p-12 text-center`}>
            <div className="mb-8">
              <div className="flex justify-center mb-4">
                {result.icon === 'healthy' && <CheckCircle className="w-20 h-20 text-cyan-500 animate-bounce" />}
                {result.icon === 'irregular' && <Moon className="w-20 h-20 text-amber-500 animate-bounce" />}
                {result.icon === 'alert' && <AlertCircle className="w-20 h-20 text-orange-500 animate-bounce" />}
                {result.icon === 'risk' && <XCircle className="w-20 h-20 text-red-500 animate-bounce" />}
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-2">
                {result.title}
              </h1>
              <div className={`inline-block bg-gradient-to-r ${result.color} text-white px-6 py-3 rounded-full text-xl font-semibold mb-6`}>
                Nota do Sono: {result.score}%
              </div>
            </div>

            <div className="bg-white/80 rounded-2xl p-6 md:p-8 mb-8">
              <p className="text-lg md:text-xl text-slate-700 leading-relaxed">
                {result.message}
              </p>
            </div>

            {/* Escala EVA do Sono */}
            <div className="bg-white/60 rounded-2xl p-6 mb-8">
              <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center justify-center gap-2">
                <Moon className="w-6 h-6" />
                Escala EVA do Sono
              </h3>
              
              {/* Barra visual da escala */}
              <div className="relative mb-4">
                <div className="w-full h-8 bg-gradient-to-r from-red-500 via-orange-400 via-yellow-400 to-cyan-400 rounded-full shadow-inner"></div>
                <div 
                  className="absolute top-0 w-4 h-8 bg-white border-2 border-slate-800 rounded-full transform -translate-x-2 shadow-lg"
                  style={{ left: `${result.score}%` }}
                ></div>
              </div>
              
              {/* Marcadores da escala */}
              <div className="flex justify-between text-xs text-slate-600 mb-2">
                <span>0%</span>
                <span>40%</span>
                <span>65%</span>
                <span>85%</span>
                <span>100%</span>
              </div>
              
              {/* Legenda colorida */}
              <div className="flex justify-between text-xs text-slate-700 font-medium">
                <span className="text-red-600">Sono em risco</span>
                <span className="text-cyan-600">Sono restaurador</span>
              </div>
            </div>

            {/* Botão WhatsApp se aplicável */}
            {result.whatsappLink && (
              <div className="mb-8">
                <a
                  href={result.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 hover:scale-105 shadow-lg"
                >
                  <Smartphone className="w-6 h-6" />
                  Falar com a Plataforma do Sono
                </a>
              </div>
            )}

            {/* Mensagem especial para sono saudável */}
            {result.score >= 85 && (
              <div className="mb-8">
                <p className="text-lg font-semibold text-slate-800 mb-2">
                  Compartilhe este teste com sua família
                </p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <button
                onClick={resetQuiz}
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 hover:scale-105 shadow-lg"
              >
                <RotateCcw className="w-5 h-5" />
                Refazer Teste
              </button>
            </div>

            {/* Mensagem final universal */}
            <div className="bg-blue-100/80 rounded-2xl p-6 text-center mb-6">
              <p className="text-lg font-semibold text-slate-800 mb-2">
                Compartilhe este teste com quem você ama
              </p>
              <p className="text-slate-600">
                Todo mundo precisa saber se anda dormindo bem ou só apagando
              </p>
            </div>

            {/* Base científica */}
            <div className="text-xs text-slate-500 bg-white/50 rounded-xl p-4">
              <p className="font-semibold mb-2">Base científica:</p>
              <p>ISI – Morin CM et al., Sleep Med, 2011 | PSQI – Buysse DJ et al., Psychiatry Res, 1989 | ESS – Johns MW, Sleep, 1991 | SCI – Espie CA et al., BJPsych Open, 2014 | STOP-Bang – Chung F et al., Chest, 2009 | AASM Sleep Hygiene Guidelines – J Clin Sleep Med, 2021 | ICSD-3 – International Classification of Sleep Disorders, 2014</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const question = questions[currentQuestion]
  const progress = ((currentQuestion + 1) / questions.length) * 100

  // Tela das perguntas
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Moon className="w-10 h-10 text-blue-300 animate-pulse" />
            <h1 className="text-2xl md:text-3xl font-bold text-white">
              Teste do Sono
            </h1>
            <Bed className="w-10 h-10 text-blue-300 animate-bounce" />
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-blue-900/50 rounded-full h-4 mb-2 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-blue-400 to-cyan-400 h-4 rounded-full transition-all duration-700 ease-out shadow-lg"
              style={{ width: `${progress}%` }}
            >
              <div className="h-full bg-white/20 animate-pulse"></div>
            </div>
          </div>
          <p className="text-blue-200 text-sm font-medium">
            Pergunta {currentQuestion + 1} de {questions.length}
            {currentQuestion <= 1 && <span className="ml-2 text-amber-300">(Perfil)</span>}
            {currentQuestion >= 2 && currentQuestion <= 13 && <span className="ml-2 text-green-300">(Sobre seu sono)</span>}
            {currentQuestion >= 14 && <span className="ml-2 text-purple-300">(Aspectos clínicos)</span>}
          </p>
        </div>

        {/* Question Card */}
        <div className="bg-gradient-to-br from-blue-50 to-amber-50 rounded-3xl shadow-2xl p-6 md:p-8 transform transition-all duration-500 hover:shadow-3xl">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-white/70 rounded-full shadow-lg">
                {currentQuestion <= 1 && <User className="w-8 h-8 text-blue-600" />}
                {currentQuestion >= 2 && currentQuestion <= 13 && <Moon className="w-8 h-8 text-purple-600" />}
                {currentQuestion >= 14 && <Stethoscope className="w-8 h-8 text-green-600" />}
              </div>
            </div>
            <h2 className="text-xl md:text-2xl font-semibold text-slate-800 leading-relaxed">
              {question.question}
            </h2>
          </div>

          {/* Options */}
          <div className="space-y-4 mb-8">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option.points)}
                className={`w-full p-4 md:p-5 rounded-2xl text-left transition-all duration-300 hover:scale-[1.02] transform ${
                  selectedOption === option.points
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-xl scale-[1.02] ring-4 ring-blue-200'
                    : 'bg-white/80 hover:bg-white/95 text-slate-700 shadow-lg hover:shadow-xl'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-base md:text-lg font-medium">
                    {question.isDemographic ? `(${String.fromCharCode(65 + index)}) ${option.text}` : `${option.points} - ${option.text}`}
                  </span>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                    selectedOption === option.points
                      ? 'border-white bg-white scale-110'
                      : 'border-slate-400 hover:border-slate-600'
                  }`}>
                    {selectedOption === option.points && (
                      <div className="w-3 h-3 rounded-full bg-blue-600 animate-pulse"></div>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Aviso sobre medicação */}
          {showMedicationWarning && (
            <div className="bg-amber-100 border-l-4 border-amber-500 p-4 mb-6 rounded-r-xl">
              <div className="flex items-center">
                <AlertTriangle className="w-6 h-6 text-amber-600 mr-3" />
                <div>
                  <p className="text-amber-800 font-semibold">Atenção!</p>
                  <p className="text-amber-700 text-sm">O uso contínuo de medicações para dormir por mais de 4 semanas exige acompanhamento médico.</p>
                  <a 
                    href="https://wa.me/5521974667367?text=Olá,%20uso%20remédio%20para%20dormir%20há%20mais%20de%204%20semanas%20e%20quero%20orientação%20sobre%20isso."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-800 underline hover:text-amber-900 text-sm font-medium"
                  >
                    Conversar com a Plataforma do Sono
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Next Button */}
          <div className="flex justify-center">
            <button
              onClick={handleNext}
              disabled={selectedOption === null}
              className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform ${
                selectedOption !== null
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white shadow-lg hover:scale-105 hover:shadow-xl'
                  : 'bg-slate-300 text-slate-500 cursor-not-allowed'
              }`}
            >
              {currentQuestion === questions.length - 1 ? 'Ver Resultado' : 'Próxima'}
              <ArrowRight className={`w-5 h-5 ${selectedOption !== null ? 'animate-pulse' : ''}`} />
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-6">
          <p className="text-blue-200 text-sm">
            <Moon className="w-4 h-4 inline mr-1" />
            Descubra como melhorar a qualidade do seu sono
          </p>
        </div>
      </div>
    </div>
  )
}