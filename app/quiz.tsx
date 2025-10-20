import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Brain, CheckCircle2, XCircle, RotateCcw, Trophy } from 'lucide-react-native';

import Colors from '@/constants/colors';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: string;
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    question: 'Qual é a unidade de medida da corrente elétrica?',
    options: ['Volt (V)', 'Ampere (A)', 'Ohm (Ω)', 'Watt (W)'],
    correctAnswer: 1,
    explanation: 'A corrente elétrica é medida em Amperes (A), que representa a quantidade de carga elétrica que passa por um ponto em um segundo.',
    category: 'Conceitos Básicos',
  },
  {
    id: 2,
    question: 'Qual cor de fio indica o condutor neutro?',
    options: ['Verde', 'Azul claro', 'Vermelho', 'Preto'],
    correctAnswer: 1,
    explanation: 'Segundo a NBR 5410, o condutor neutro deve ser identificado pela cor azul claro.',
    category: 'Instalações',
  },
  {
    id: 3,
    question: 'A fórmula da Lei de Ohm é:',
    options: ['P = V × I', 'V = R × I', 'E = m × c²', 'F = m × a'],
    correctAnswer: 1,
    explanation: 'A Lei de Ohm estabelece que V = R × I, onde V é tensão, R é resistência e I é corrente.',
    category: 'Teoria',
  },
  {
    id: 4,
    question: 'O que é um disjuntor?',
    options: [
      'Dispositivo que mede corrente',
      'Dispositivo de proteção contra sobrecarga',
      'Dispositivo que aumenta tensão',
      'Dispositivo que armazena energia',
    ],
    correctAnswer: 1,
    explanation: 'O disjuntor é um dispositivo de proteção que interrompe automaticamente o circuito em caso de sobrecarga ou curto-circuito.',
    category: 'Componentes',
  },
  {
    id: 5,
    question: 'Qual multímetro usar para medir tensão em uma tomada?',
    options: [
      'Modo de corrente DC',
      'Modo de resistência',
      'Modo de tensão AC',
      'Modo de continuidade',
    ],
    correctAnswer: 2,
    explanation: 'Para medir tensão em tomadas residenciais, use o modo de tensão AC (corrente alternada), pois a rede elétrica fornece corrente alternada.',
    category: 'Multímetro',
  },
  {
    id: 6,
    question: 'Um chuveiro de 5500W em 220V consome aproximadamente:',
    options: ['10A', '15A', '25A', '40A'],
    correctAnswer: 2,
    explanation: 'Usando P = V × I, temos I = P / V = 5500 / 220 = 25A.',
    category: 'Cálculos',
  },
  {
    id: 7,
    question: 'O que o DR (Diferencial Residual) protege?',
    options: [
      'Contra sobrecarga',
      'Contra choque elétrico',
      'Contra raios',
      'Contra variação de tensão',
    ],
    correctAnswer: 1,
    explanation: 'O DR detecta fugas de corrente e desliga o circuito rapidamente, protegendo contra choques elétricos.',
    category: 'Segurança',
  },
  {
    id: 8,
    question: 'Qual a diferença entre AC e DC?',
    options: [
      'AC é mais perigoso que DC',
      'AC inverte o sentido, DC não',
      'AC é usado em pilhas',
      'DC não pode ser transformado',
    ],
    correctAnswer: 1,
    explanation: 'AC (corrente alternada) inverte o sentido periodicamente, enquanto DC (corrente contínua) flui sempre no mesmo sentido.',
    category: 'Conceitos Básicos',
  },
];

export default function QuizScreen() {
  const [currentQuestion, setCurrentQuestion] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  const question = QUESTIONS[currentQuestion];

  const handleAnswer = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    setShowResult(true);

    if (answerIndex === question.correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setQuizFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setQuizFinished(false);
  };

  if (quizFinished) {
    const percentage = Math.round((score / QUESTIONS.length) * 100);
    let message = '';
    let emoji = '';

    if (percentage >= 80) {
      message = 'Excelente! Você domina os conceitos!';
      emoji = '🏆';
    } else if (percentage >= 60) {
      message = 'Muito bem! Continue estudando!';
      emoji = '👍';
    } else if (percentage >= 40) {
      message = 'Bom começo! Revise os conceitos.';
      emoji = '📚';
    } else {
      message = 'Continue praticando! Você vai melhorar!';
      emoji = '💪';
    }

    return (
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.finishContent}>
          <Trophy size={80} color={Colors.secondary} strokeWidth={2} />
          <Text style={styles.finishEmoji}>{emoji}</Text>
          <Text style={styles.finishTitle}>Quiz Concluído!</Text>
          <Text style={styles.finishMessage}>{message}</Text>

          <View style={styles.scoreCard}>
            <Text style={styles.scoreLabel}>Sua Pontuação</Text>
            <Text style={styles.scoreValue}>
              {score} / {QUESTIONS.length}
            </Text>
            <Text style={styles.scorePercentage}>{percentage}%</Text>
          </View>

          <TouchableOpacity style={styles.restartButton} onPress={handleRestart}>
            <RotateCcw size={20} color="#FFFFFF" />
            <Text style={styles.restartButtonText}>Refazer Quiz</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              { width: `${((currentQuestion + 1) / QUESTIONS.length) * 100}%` },
            ]}
          />
        </View>
        <View style={styles.headerInfo}>
          <Text style={styles.questionNumber}>
            Questão {currentQuestion + 1} de {QUESTIONS.length}
          </Text>
          <Text style={styles.scoreText}>Pontos: {score}</Text>
        </View>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.categoryBadge}>
          <Brain size={16} color={Colors.primary} />
          <Text style={styles.categoryText}>{question.category}</Text>
        </View>

        <Text style={styles.questionText}>{question.question}</Text>

        <View style={styles.optionsList}>
          {question.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrect = index === question.correctAnswer;
            const showCorrect = showResult && isCorrect;
            const showIncorrect = showResult && isSelected && !isCorrect;

            return (
              <TouchableOpacity
                key={index}
                style={[
                  styles.optionButton,
                  isSelected && !showResult && styles.optionSelected,
                  showCorrect && styles.optionCorrect,
                  showIncorrect && styles.optionIncorrect,
                ]}
                onPress={() => !showResult && handleAnswer(index)}
                disabled={showResult}
                activeOpacity={0.7}
              >
                <View style={styles.optionContent}>
                  <Text
                    style={[
                      styles.optionText,
                      (showCorrect || showIncorrect) && styles.optionTextBold,
                    ]}
                  >
                    {option}
                  </Text>
                  {showCorrect && <CheckCircle2 size={24} color={Colors.success} />}
                  {showIncorrect && <XCircle size={24} color={Colors.danger} />}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {showResult && (
          <View
            style={[
              styles.explanationCard,
              selectedAnswer === question.correctAnswer
                ? styles.explanationCorrect
                : styles.explanationIncorrect,
            ]}
          >
            <Text style={styles.explanationTitle}>
              {selectedAnswer === question.correctAnswer ? '✓ Correto!' : '✗ Incorreto'}
            </Text>
            <Text style={styles.explanationText}>{question.explanation}</Text>
          </View>
        )}
      </ScrollView>

      {showResult && (
        <View style={styles.footer}>
          <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
            <Text style={styles.nextButtonText}>
              {currentQuestion < QUESTIONS.length - 1 ? 'Próxima Questão' : 'Finalizar Quiz'}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  header: {
    backgroundColor: Colors.light.card,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  progressBar: {
    height: 4,
    backgroundColor: Colors.light.border,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
  },
  headerInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  questionNumber: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.light.textSecondary,
  },
  scoreText: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.primary,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: Colors.primary + '15',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
    marginBottom: 16,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600' as const,
    color: Colors.primary,
  },
  questionText: {
    fontSize: 20,
    fontWeight: '600' as const,
    color: Colors.light.text,
    lineHeight: 28,
    marginBottom: 24,
  },
  optionsList: {
    gap: 12,
  },
  optionButton: {
    backgroundColor: Colors.light.card,
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: Colors.light.border,
  },
  optionSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary + '10',
  },
  optionCorrect: {
    borderColor: Colors.success,
    backgroundColor: Colors.success + '10',
  },
  optionIncorrect: {
    borderColor: Colors.danger,
    backgroundColor: Colors.danger + '10',
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  optionText: {
    flex: 1,
    fontSize: 16,
    color: Colors.light.text,
    lineHeight: 22,
  },
  optionTextBold: {
    fontWeight: '600' as const,
  },
  explanationCard: {
    marginTop: 20,
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
  },
  explanationCorrect: {
    backgroundColor: Colors.success + '10',
    borderLeftColor: Colors.success,
  },
  explanationIncorrect: {
    backgroundColor: Colors.danger + '10',
    borderLeftColor: Colors.danger,
  },
  explanationTitle: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: Colors.light.text,
    marginBottom: 8,
  },
  explanationText: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    lineHeight: 20,
  },
  footer: {
    padding: 20,
    backgroundColor: Colors.light.card,
    borderTopWidth: 1,
    borderTopColor: Colors.light.border,
  },
  nextButton: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#FFFFFF',
  },
  finishContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  finishEmoji: {
    fontSize: 64,
    marginTop: 16,
  },
  finishTitle: {
    fontSize: 28,
    fontWeight: '700' as const,
    color: Colors.light.text,
    marginTop: 16,
  },
  finishMessage: {
    fontSize: 16,
    color: Colors.light.textSecondary,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 32,
  },
  scoreCard: {
    backgroundColor: Colors.secondary + '20',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.secondary,
    marginBottom: 32,
    minWidth: 200,
  },
  scoreLabel: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.light.textSecondary,
    marginBottom: 8,
  },
  scoreValue: {
    fontSize: 32,
    fontWeight: '700' as const,
    color: Colors.light.text,
    marginBottom: 4,
  },
  scorePercentage: {
    fontSize: 48,
    fontWeight: '700' as const,
    color: Colors.secondary,
  },
  restartButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 32,
    gap: 8,
  },
  restartButtonText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#FFFFFF',
  },
});
