import React, { useEffect, useState } from 'react';
import {
  SafeAreaView, ScrollView, View, Text, Pressable, StyleSheet,
  StatusBar, AccessibilityInfo, Switch
} from 'react-native';
import * as Speech from 'expo-speech';

type Screen = 'Home' | 'Lessons' | 'Lesson' | 'Quiz' | 'Progress' | 'Settings';

const GREEN = '#08783D';
const NAVY = '#12345A';
const GOLD = '#F4B942';
const PURPLE = '#6B55B5';

type Lesson = {
  title: string;
  objective: string;
  paragraphs: string[];
  keyPoints: string[];
};

const lessons: Lesson[] = [
  {
    title: 'Citizenship Education',
    objective: 'Explain who a citizen is and identify basic rights and responsibilities.',
    paragraphs: [
      'A citizen is a recognised member of a country who has rights and responsibilities under its laws.',
      'Citizenship involves belonging to a community and taking part in its development. People can contribute by obeying lawful rules, respecting others, protecting public property and helping their communities.',
      'Rights are freedoms and protections recognised by law. Responsibilities are duties people are expected to perform. Rights and responsibilities work together in a peaceful society.'
    ],
    keyPoints: ['A citizen belongs to a country.', 'Rights are legal freedoms and protections.', 'Responsibilities are duties citizens are expected to perform.']
  },
  {
    title: 'Democracy',
    objective: 'Describe democracy and explain why participation matters.',
    paragraphs: [
      'Democracy is a system of government in which people have a role in choosing leaders and influencing public decisions.',
      'Democratic principles include participation, equality before the law, respect for rights, accountability and the rule of law.',
      'Citizens can participate by learning about public issues, taking part in lawful civic activities and making informed choices when eligible.'
    ],
    keyPoints: ['Democracy includes participation by the people.', 'The rule of law applies to everyone.', 'Accountability means leaders should explain their decisions.']
  },
  {
    title: 'Human Rights',
    objective: 'Identify human rights and explain why they should be respected.',
    paragraphs: [
      'Human rights are basic rights and freedoms that belong to people. They include protections such as dignity, equality and freedom from discrimination.',
      'Respecting human rights means treating people fairly and recognising that other people also have rights.',
      'Rights may have lawful limits in certain circumstances. Students should learn the rights and protections set out in the applicable Nigerian legal framework.'
    ],
    keyPoints: ['Human rights protect human dignity.', 'People should respect the rights of others.', 'Rights and their lawful limits are defined by applicable law.']
  }
];

const questions = [
  {
    question: 'What is democracy?',
    options: ['Government by the people', 'Government by one person only', 'Rule without laws', 'A type of school'],
    answer: 0,
    explanation: 'Democracy gives people a role in choosing leaders and influencing public decisions.'
  },
  {
    question: 'What is a responsibility of a citizen?',
    options: ['Destroy public property', 'Respect other people and lawful rules', 'Ignore every community issue', 'Prevent others from learning'],
    answer: 1,
    explanation: 'Respecting others and lawful rules are examples of responsible citizenship.'
  }
];

function announce(message: string) {
  AccessibilityInfo.announceForAccessibility(message);
}

function speak(text: string) {
  Speech.stop();
  Speech.speak(text, {
    language: 'en-NG',
    rate: 0.88,
    onError: () => announce('Speech playback is unavailable. Check the text to speech engine on this device.')
  });
}

function Button({ label, onPress, secondary = false }: {
  label: string; onPress: () => void; secondary?: boolean;
}) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label}
      onPress={onPress} style={[styles.button, secondary && styles.secondaryButton]}>
      <Text style={[styles.buttonText, secondary && styles.secondaryButtonText]}>{label}</Text>
    </Pressable>
  );
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('Home');
  const [lessonIndex, setLessonIndex] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [largeText, setLargeText] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [language, setLanguage] = useState('English');
  const [completedLessons, setCompletedLessons] = useState<number[]>([]);
  const lesson = lessons[lessonIndex];
  const question = questions[questionIndex];

  useEffect(() => {
    return () => { Speech.stop(); };
  }, []);

  const go = (next: Screen) => {
    Speech.stop();
    setScreen(next);
    announce(`${next} screen`);
  };

  const speakLesson = () => {
    const content = `${lesson.title}. Learning objective: ${lesson.objective}. ${lesson.paragraphs.join(' ')} Key points. ${lesson.keyPoints.join(' ')}`;
    speak(content);
  };

  const stopSpeech = () => {
    Speech.stop();
    announce('Audio stopped');
  };

  const finishLesson = () => {
    setCompletedLessons(old => old.includes(lessonIndex) ? old : [...old, lessonIndex]);
    announce(`${lesson.title} marked as completed`);
    go('Lessons');
  };

  const chooseAnswer = (index: number) => {
    if (answer !== null) return;
    setAnswer(index);
    if (index === question.answer) setScore(old => old + 1);
    announce(index === question.answer ? 'Correct answer' : 'Incorrect answer');
  };

  const nextQuestion = () => {
    setAnswer(null);
    if (questionIndex < questions.length - 1) setQuestionIndex(questionIndex + 1);
    else {
      announce(`Quiz complete. You scored ${score} out of ${questions.length}`);
      setQuestionIndex(0);
      go('Progress');
    }
  };

  const screenStyle = highContrast ? styles.safeHighContrast : styles.safe;
  const textSize = largeText ? 19 : 15;

  const Header = () => (
    <View style={styles.header}>
      <Text style={styles.brand}>NAMI <Text style={styles.brandAccent}>LEARN</Text></Text>
      <Text style={styles.headerSub}>JSS3 • Social Studies • Prototype v0.2</Text>
    </View>
  );

  const Home = () => (
    <>
      <View style={styles.hero}>
        <Text style={styles.eyebrowLight}>WELCOME TO YOUR CLASSROOM</Text>
        <Text style={styles.heroTitle}>Learn today. Lead tomorrow.</Text>
        <Text style={styles.bodyLight}>Inclusive learning for every student.</Text>
      </View>
      <Text style={styles.sectionTitle}>Continue learning</Text>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>JSS3 Social Studies</Text>
        <Text style={[styles.body, {fontSize: textSize}]}>First-term pilot • {lessons.length} sample lessons</Text>
        <Button label="Explore lessons" onPress={() => go('Lessons')} />
      </View>
      <View style={styles.grid}>
        <View style={styles.gridItem}><Button label="Listen to a lesson" onPress={() => go('Lesson')} /></View>
        <View style={styles.gridItem}><Button label="Take a quiz" secondary onPress={() => go('Quiz')} /></View>
        <View style={styles.gridItem}><Button label="My progress" secondary onPress={() => go('Progress')} /></View>
        <View style={styles.gridItem}><Button label="Accessibility settings" onPress={() => go('Settings')} /></View>
      </View>
      <Text style={styles.note}>This prototype includes device text-to-speech for sample English lesson content. It is not a complete or curriculum-approved course.</Text>
    </>
  );

  const Lessons = () => (
    <>
      <Text style={styles.sectionTitle}>Lesson library</Text>
      <Text style={[styles.body, {fontSize: textSize}]}>Choose a sample topic to open its lesson.</Text>
      {lessons.map((item, index) => (
        <Pressable key={item.title} accessibilityRole="button"
          accessibilityLabel={`Open lesson ${index + 1}: ${item.title}. ${item.objective}. ${completedLessons.includes(index) ? 'Completed.' : 'Not completed.'}`}
          style={styles.lessonRow} onPress={() => { setLessonIndex(index); go('Lesson'); }}>
          <View style={styles.number}><Text style={styles.numberText}>{index + 1}</Text></View>
          <View style={{flex: 1}}>
            <Text style={[styles.cardTitle, {fontSize: largeText ? 19 : 17}]}>{item.title}</Text>
            <Text style={[styles.body, {fontSize: textSize}]}>{item.objective}</Text>
            {completedLessons.includes(index) && <Text style={styles.completed}>Completed</Text>}
          </View>
          <Text accessibilityElementsHidden style={styles.chevron}>›</Text>
        </Pressable>
      ))}
    </>
  );

  const LessonScreen = () => (
    <>
      <Text style={styles.sectionTitle}>{lesson.title}</Text>
      <View style={styles.card}>
        <Text style={styles.eyebrow}>LEARNING OBJECTIVE</Text>
        <Text style={[styles.bodyStrong, {fontSize: textSize}]}>{lesson.objective}</Text>
        <View style={styles.row}>
          <View style={{flex: 1}}><Button label="Listen to lesson" onPress={speakLesson} /></View>
          <View style={{flex: 1}}><Button label="Stop audio" secondary onPress={stopSpeech} /></View>
        </View>
        {lesson.paragraphs.map((paragraph, index) => (
          <Text key={index} style={[styles.body, {fontSize: textSize}]}>{paragraph}</Text>
        ))}
        <Text style={styles.cardTitle}>Key points</Text>
        {lesson.keyPoints.map((point, index) => (
          <Text key={index} style={[styles.body, {fontSize: textSize}]}>• {point}</Text>
        ))}
        <Button label="Mark lesson completed" onPress={finishLesson} />
      </View>
      <View style={styles.row}>
        <View style={{flex: 1}}><Button label="Previous" secondary onPress={() => setLessonIndex(Math.max(0, lessonIndex - 1))} /></View>
        <View style={{flex: 1}}><Button label="Next" onPress={() => setLessonIndex(Math.min(lessons.length - 1, lessonIndex + 1))} /></View>
      </View>
    </>
  );

  const Quiz = () => (
    <>
      <Text style={styles.sectionTitle}>Practice quiz</Text>
      <View style={styles.card}>
        <Text style={styles.eyebrow}>QUESTION {questionIndex + 1} OF {questions.length}</Text>
        <Text style={[styles.cardTitle, {fontSize: largeText ? 21 : 18}]}>{question.question}</Text>
        {question.options.map((choice, index) => (
          <Pressable key={choice} accessibilityRole="radio"
            accessibilityState={{checked: answer === index, disabled: answer !== null}}
            accessibilityLabel={`Option ${String.fromCharCode(65 + index)}: ${choice}`}
            onPress={() => chooseAnswer(index)}
            style={[styles.option, answer === index && styles.optionSelected]}>
            <Text style={styles.optionLetter}>{String.fromCharCode(65 + index)}.</Text>
            <Text style={[styles.optionText, {fontSize: textSize}]}>{choice}</Text>
          </Pressable>
        ))}
        {answer !== null && (
          <View accessibilityLiveRegion="polite" style={styles.feedback}>
            <Text style={styles.cardTitle}>{answer === question.answer ? 'Correct!' : 'Not quite.'}</Text>
            <Text style={[styles.body, {fontSize: textSize}]}>{question.explanation}</Text>
            <Button label={questionIndex === questions.length - 1 ? 'Finish quiz' : 'Next question'} onPress={nextQuestion} />
          </View>
        )}
        <Button label="Read question aloud" secondary onPress={() => speak(`${question.question}. ${question.options.map((o, i) => `Option ${String.fromCharCode(65+i)}. ${o}`).join('. ')}`)} />
      </View>
    </>
  );

  const Progress = () => (
    <>
      <Text style={styles.sectionTitle}>My progress</Text>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Your learning journey</Text>
        <Text style={[styles.body, {fontSize: textSize}]}>{completedLessons.length} of {lessons.length} sample lessons completed.</Text>
        <View style={styles.progressTrack}><View style={[styles.progressFill, {width: `${completedLessons.length / lessons.length * 100}%`}]} /></View>
        <Text style={[styles.body, {fontSize: textSize}]}>Last quiz score: {score} correct answer(s) in this session.</Text>
        <Text style={styles.note}>Progress currently lasts only while this prototype remains open. Persistent saving will be added in a later build.</Text>
      </View>
    </>
  );

  const Settings = () => (
    <>
      <Text style={styles.sectionTitle}>Accessibility and preferences</Text>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Preferred language</Text>
        <Text style={styles.body}>Language selection is a preference only in this prototype. Localised lesson text and recorded narration are not yet included.</Text>
        {['English', 'Hausa', 'Nupe', 'Gwari'].map(item => (
          <Pressable key={item} accessibilityRole="radio" accessibilityState={{checked: language === item}}
            onPress={() => {setLanguage(item); announce(`${item} selected`);}}
            style={[styles.option, language === item && styles.optionSelected]}>
            <Text style={[styles.optionText, {fontSize: textSize}]}>{item}{language === item ? ' — selected' : ''}</Text>
          </Pressable>
        ))}
        <View style={styles.settingRow}>
          <View style={{flex: 1}}>
            <Text style={styles.cardTitle}>Large text</Text>
            <Text style={styles.body}>Increase lesson and question text.</Text>
          </View>
          <Switch accessibilityLabel="Large text" value={largeText} onValueChange={setLargeText} />
        </View>
        <View style={styles.settingRow}>
          <View style={{flex: 1}}>
            <Text style={styles.cardTitle}>High contrast</Text>
            <Text style={styles.body}>Use stronger contrast for the app background.</Text>
          </View>
          <Switch accessibilityLabel="High contrast" value={highContrast} onValueChange={setHighContrast} />
        </View>
        <Text style={styles.note}>For full screen-reader operation, enable TalkBack in Android Settings → Accessibility. This app still requires hands-on testing with blind and low-vision students.</Text>
      </View>
    </>
  );

  const screens: Record<Screen, React.ReactNode> = {
    Home: <Home />, Lessons: <Lessons />, Lesson: <LessonScreen />, Quiz: <Quiz />,
    Progress: <Progress />, Settings: <Settings />
  };

  return (
    <SafeAreaView style={screenStyle}>
      <StatusBar barStyle="light-content" backgroundColor={GREEN} />
      <Header />
      <ScrollView contentContainerStyle={styles.content}>
        {screens[screen]}
      </ScrollView>
      <View style={styles.nav} accessibilityRole="tablist" accessibilityLabel="Main navigation">
        {(['Home', 'Lessons', 'Quiz', 'Progress', 'Settings'] as Screen[]).map(item => (
          <Pressable key={item} accessibilityRole="tab" accessibilityState={{selected: screen === item}}
            accessibilityLabel={item} onPress={() => go(item)} style={styles.navItem}>
            <Text style={[styles.navText, screen === item && styles.navTextActive]}>{item}</Text>
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {flex: 1, backgroundColor: '#F5F8F6'},
  safeHighContrast: {flex: 1, backgroundColor: '#FFFFFF'},
  header: {backgroundColor: GREEN, paddingHorizontal: 20, paddingTop: 14, paddingBottom: 13},
  brand: {color: '#FFFFFF', fontSize: 24, fontWeight: '900', letterSpacing: 1},
  brandAccent: {color: GOLD},
  headerSub: {color: '#E7F4EC', fontSize: 13, marginTop: 3},
  content: {padding: 18, paddingBottom: 28},
  hero: {backgroundColor: NAVY, borderRadius: 18, padding: 22, marginBottom: 22},
  eyebrow: {color: GREEN, fontSize: 12, fontWeight: '800', letterSpacing: 1, marginBottom: 8},
  eyebrowLight: {color: '#DDF4E5', fontSize: 12, fontWeight: '800', letterSpacing: 1, marginBottom: 8},
  heroTitle: {color: '#FFFFFF', fontSize: 25, fontWeight: '800', marginBottom: 8},
  bodyLight: {color: '#EAF2F8', fontSize: 15},
  sectionTitle: {color: NAVY, fontSize: 23, fontWeight: '800', marginBottom: 12},
  card: {backgroundColor: '#FFFFFF', borderRadius: 16, padding: 17, marginVertical: 8, borderWidth: 1, borderColor: '#E1EAE4'},
  cardTitle: {color: NAVY, fontSize: 17, fontWeight: '800', marginBottom: 7},
  bodyStrong: {color: NAVY, fontWeight: '700', lineHeight: 25, marginBottom: 12},
  body: {color: '#344456', fontSize: 15, lineHeight: 23, marginBottom: 10},
  button: {backgroundColor: GREEN, borderRadius: 12, paddingVertical: 13, paddingHorizontal: 14, alignItems: 'center', justifyContent: 'center', minHeight: 48, marginTop: 8},
  buttonText: {color: '#FFFFFF', fontSize: 15, fontWeight: '800', textAlign: 'center'},
  secondaryButton: {backgroundColor: '#EAF2ED', borderWidth: 1, borderColor: GREEN},
  secondaryButtonText: {color: GREEN},
  grid: {flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -5},
  gridItem: {width: '50%', padding: 5},
  note: {color: '#637184', fontSize: 12, lineHeight: 18, marginTop: 12},
  lessonRow: {backgroundColor: '#FFFFFF', borderRadius: 14, padding: 13, marginVertical: 5, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#E1EAE4'},
  number: {width: 38, height: 38, borderRadius: 19, backgroundColor: '#EAF2ED', alignItems: 'center', justifyContent: 'center', marginRight: 12},
  numberText: {color: GREEN, fontWeight: '900', fontSize: 16},
  chevron: {color: GREEN, fontSize: 28, paddingHorizontal: 8},
  row: {flexDirection: 'row', gap: 8, marginTop: 8},
  option: {borderWidth: 1, borderColor: '#CBD6CE', borderRadius: 12, padding: 14, marginVertical: 5, flexDirection: 'row', alignItems: 'center', minHeight: 48},
  optionSelected: {borderColor: GREEN, backgroundColor: '#EAF5EE'},
  optionLetter: {color: GREEN, fontWeight: '900', marginRight: 10, fontSize: 16},
  optionText: {color: NAVY, fontSize: 15, flex: 1},
  feedback: {backgroundColor: '#EFF7F0', borderRadius: 12, padding: 13, marginVertical: 12},
  progressTrack: {height: 12, backgroundColor: '#E3EAE5', borderRadius: 8, overflow: 'hidden', marginVertical: 12},
  progressFill: {height: 12, backgroundColor: GREEN},
  completed: {color: GREEN, fontWeight: '800', fontSize: 12},
  settingRow: {flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 10, borderTopWidth: 1, borderTopColor: '#E5ECE7'},
  nav: {flexDirection: 'row', backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: '#DCE5DE', paddingVertical: 9},
  navItem: {flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 7, minHeight: 44},
  navText: {color: '#596777', fontSize: 11, fontWeight: '600'},
  navTextActive: {color: GREEN, fontWeight: '900'}
});
