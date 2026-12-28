import { useEffect, useState } from 'react';
import { View, Text, Pressable, ActivityIndicator, StyleSheet } from 'react-native';
import { Colors } from '@/constants/Colors';

const API = 'https://opentdb.com/api.php?amount=5&type=multiple&encode=url3986';
const TOO_MANY_REQUESTS = 'Çok sık istek gönderildi. 5 saniye bekleyip tekrar dene.';

// API'nin gönderdiği biçim
type ApiQuestion = {
  category: string;
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
};

type TriviaResponse = {
  response_code: number;
  results: ApiQuestion[];
};

// Ekranın ihtiyaç duyduğu biçim
type Question = {
  category: string;
  question: string;
  correct: string;
  answers: string[];
};

function shuffle(items: string[]) {
  return [...items].sort(() => Math.random() - 0.5);
}

function toQuestion(q: ApiQuestion): Question {
  const correct = decodeURIComponent(q.correct_answer);
  const wrong = q.incorrect_answers.map((a) => decodeURIComponent(a));
  return {
    category: decodeURIComponent(q.category),
    question: decodeURIComponent(q.question),
    correct,
    answers: shuffle([correct, ...wrong]),
  };
}

export default function Trivia() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [round, setRound] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function loadQuestions() {
      try {
        const response = await fetch(API);
        if (response.status === 429) throw new Error(TOO_MANY_REQUESTS);
        if (!response.ok) throw new Error(`Sunucu hatası: ${response.status}`);

        const data: TriviaResponse = await response.json();
        // HTTP başarılı olsa bile API kendi sonucunu response_code ile bildiriyor
        if (data.response_code === 5) throw new Error(TOO_MANY_REQUESTS);
        if (data.response_code !== 0) throw new Error('Soru bulunamadı.');

        if (!ignore) setQuestions(data.results.map(toQuestion));
      } catch (e) {
        if (!ignore) setError(e instanceof Error ? e.message : 'Bilinmeyen hata');
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadQuestions();
    return () => {
      ignore = true;
    };
  }, [round]);

  const newGame = () => {
    setQuestions([]);
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setError(null);
    setLoading(true);
    setRound((r) => r + 1);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={Colors.gold} />
        <Text style={styles.light}>Sorular hazırlanıyor...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
        <Pressable style={styles.button} onPress={newGame}>
          <Text style={styles.buttonText}>Tekrar Dene</Text>
        </Pressable>
      </View>
    );
  }

  if (current >= questions.length) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>Oyun bitti!</Text>
        <Text style={styles.light}>
          Skorun: {score} / {questions.length}
        </Text>
        <Pressable style={styles.button} onPress={newGame}>
          <Text style={styles.buttonText}>Yeni Oyun</Text>
        </Pressable>
      </View>
    );
  }

  const q = questions[current];
  const answered = selected !== null;
  const isLast = current === questions.length - 1;

  const choose = (answer: string) => {
    if (answered) return;
    setSelected(answer);
    if (answer === q.correct) setScore(score + 1);
  };

  const next = () => {
    setSelected(null);
    setCurrent(current + 1);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.progress}>
        Soru {current + 1} / {questions.length} · Skor: {score}
      </Text>
      <Text style={styles.category}>{q.category}</Text>
      <Text style={styles.question}>{q.question}</Text>

      {q.answers.map((answer) => (
        <Pressable
          key={answer}
          style={[
            styles.answer,
            answered && answer === q.correct && styles.correct,
            answered && answer === selected && answer !== q.correct && styles.wrong,
          ]}
          onPress={() => choose(answer)}
        >
          <Text style={styles.answerText}>{answer}</Text>
        </Pressable>
      ))}

      {answered && (
        <Pressable style={styles.button} onPress={next}>
          <Text style={styles.buttonText}>{isLast ? 'Sonucu Gör' : 'Sonraki Soru'}</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.navy, padding: 24, paddingTop: 72 },
  center: {
    flex: 1,
    backgroundColor: Colors.navy,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
    padding: 24,
  },
  light: { color: Colors.white, fontSize: 18 },
  title: { color: Colors.gold, fontSize: 32, fontWeight: 'bold' },
  error: { color: Colors.danger, fontSize: 16, textAlign: 'center' },
  progress: { color: Colors.muted, marginBottom: 8 },
  category: { color: Colors.gold, marginBottom: 8 },
  question: { color: Colors.white, fontSize: 22, fontWeight: 'bold', marginBottom: 24 },
  answer: { backgroundColor: Colors.navyLight, padding: 16, borderRadius: 12, marginBottom: 10 },
  correct: { backgroundColor: Colors.success },
  wrong: { backgroundColor: Colors.danger },
  answerText: { color: Colors.white, fontSize: 17 },
  button: {
    backgroundColor: Colors.gold,
    padding: 16,
    borderRadius: 12,
    marginTop: 12,
    alignSelf: 'stretch',
  },
  buttonText: { color: Colors.navy, fontSize: 18, fontWeight: 'bold', textAlign: 'center' },
});
