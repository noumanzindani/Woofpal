import React, { useState, useEffect, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Dimensions, TextInput, ActivityIndicator, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, ArrowRight, Calendar as CalendarIcon } from 'lucide-react-native';
import { useLocalization } from '@/hooks/useLocalization';

const { width } = Dimensions.get('window');

type QuestionType = 'intro' | 'single' | 'multiple' | 'info' | 'text' | 'date' | 'animated' | 'loading' | 'profile' | 'reviews' | 'commitment';

interface QuestionData {
  type: QuestionType;
  headline?: string;
  title?: string;
  text?: string;
  subText?: string;
  quote?: string;
  question?: string;
  placeholder?: string;
  options?: string[];
  multiSelect?: boolean;
  buttonText?: string;
  image?: any;
  reviews?: string[];
}

export default function QuestionnaireScreen() {
  const router = useRouter();
  const { t } = useLocalization();
  const [currentPage, setCurrentPage] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string[]>>({});
  const [textInputs, setTextInputs] = useState<Record<number, string>>({});
  const [fadeAnim] = useState(new Animated.Value(0));
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedYear, setSelectedYear] = useState<number>(new Date().getFullYear());
  const [selectedMonth, setSelectedMonth] = useState<number>(new Date().getMonth());
  const [selectedDay, setSelectedDay] = useState<number>(new Date().getDate());

  const questions: QuestionData[] = [
    { type: 'intro', headline: t('q1Headline'), text: t('q1Text'), buttonText: t('q1Button'), image: require('@/assets/images/image1.png') },
    { type: 'single', question: t('q2Question'), options: [t('q2Option1'), t('q2Option2'), t('q2Option3'), t('q2Option4'), t('q2Option5')], image: require('@/assets/images/image2.png') },
    { type: 'single', question: t('q3Question'), options: [t('q3Option1'), t('q3Option2'), t('q3Option3'), t('q3Option4'), t('q3Option5'), t('q3Option6')], image: require('@/assets/images/image3.png') },
    { type: 'multiple', question: t('q4Question'), options: [t('q4Option1'), t('q4Option2'), t('q4Option3'), t('q4Option4'), t('q4Option5'), t('q4Option6'), t('q4Option7')], multiSelect: true, image: require('@/assets/images/image4.png') },
    { type: 'single', question: t('q5Question'), options: [t('q5Option1'), t('q5Option2'), t('q5Option3'), t('q5Option4'), t('q5Option5'), t('q5Option6'), t('q5Option7')], image: require('@/assets/images/image5.png') },
    { type: 'multiple', question: t('q6Question'), options: [t('q6Option1'), t('q6Option2'), t('q6Option3'), t('q6Option4'), t('q6Option5'), t('q6Option6'), t('q6Option7')], multiSelect: true, image: require('@/assets/images/image16.png') },
    { type: 'info', text: t('q7Text'), buttonText: t('continue'), image: require('@/assets/images/image7.png') },
    { type: 'single', question: t('q8Question'), options: [t('q8Option1'), t('q8Option2'), t('q8Option3'), t('q8Option4'), t('q8Option5')], image: require('@/assets/images/image8.png') },
    { type: 'single', question: t('q9Question'), options: [t('q9Option1'), t('q9Option2'), t('q9Option3'), t('q9Option4'), t('q9Option5')], image: require('@/assets/images/image9.png') },
    { type: 'single', question: t('q10Question'), options: [t('q10Option1'), t('q10Option2'), t('q10Option3'), t('q10Option4'), t('q10Option5'), t('q10Option6')], image: require('@/assets/images/image10.png') },
    { type: 'multiple', question: t('q11Question'), options: [t('q11Option1'), t('q11Option2'), t('q11Option3'), t('q11Option4'), t('q11Option5'), t('q11Option6')], multiSelect: true, image: require('@/assets/images/image11.png') },
    { type: 'info', text: t('q12Text'), buttonText: t('continue'), image: require('@/assets/images/image12.png') },
    { type: 'single', question: t('q13Question'), options: [t('q13Option1'), t('q13Option2'), t('q13Option3'), t('q13Option4'), t('q13Option5')], image: require('@/assets/images/image13.png') },
    { type: 'single', question: t('q14Question'), options: [t('q14Option1'), t('q14Option2'), t('q14Option3'), t('q14Option4'), t('q14Option5')], image: require('@/assets/images/image14.png') },
    { type: 'single', question: t('q15Question'), options: [t('q15Option1'), t('q15Option2'), t('q15Option3'), t('q15Option4'), t('q15Option5'), t('q15Option6')], image: require('@/assets/images/image15.png') },
    { type: 'single', question: t('q16Question'), options: [t('q16Option1'), t('q16Option2'), t('q16Option3'), t('q16Option4')], image: require('@/assets/images/image16.png') },
    { type: 'single', question: t('q17Question'), options: [t('q17Option1'), t('q17Option2'), t('q17Option3'), t('q17Option4')], image: require('@/assets/images/image17.png') },
    { type: 'single', question: t('q18Question'), options: [t('q18Option1'), t('q18Option2'), t('q18Option3'), t('q18Option4')], image: require('@/assets/images/image18.png') },
    { type: 'info', text: t('q19Text'), buttonText: t('continue'), image: require('@/assets/images/image19.png') },
    { type: 'single', question: t('q20Question'), options: [t('q20Option1'), t('q20Option2'), t('q20Option3'), t('q20Option4')], image: require('@/assets/images/image20.png') },
    { type: 'single', question: t('q21Question'), options: [t('q21Option1'), t('q21Option2'), t('q21Option3'), t('q21Option4')], image: require('@/assets/images/image21.png') },
    { type: 'single', question: t('q22Question'), options: [t('q22Option1'), t('q22Option2'), t('q22Option3'), t('q22Option4'), t('q22Option5')], image: require('@/assets/images/image22.png') },
    { type: 'info', text: t('q23Text'), buttonText: t('continue'), image: require('@/assets/images/image23.png') },
    { type: 'text', question: t('q24Question'), placeholder: t('q24Placeholder'), image: require('@/assets/images/image24.png') },
    { type: 'text', question: t('q25Question'), placeholder: t('q25Placeholder'), options: [t('q25Option1')], image: require('@/assets/images/image1.png') },
    { type: 'single', question: t('q26Question'), options: [t('q26Option1'), t('q26Option2'), t('q26Option3')], image: require('@/assets/images/image2.png') },
    { type: 'date', question: t('q27Question'), placeholder: t('q27Placeholder'), image: require('@/assets/images/image3.png') },
    { type: 'commitment', text: t('q28Text'), quote: t('q28Quote'), placeholder: t('q28Placeholder'), buttonText: t('q28Button'), image: require('@/assets/images/image4.png') },
    { type: 'single', question: t('q29Question'), options: [t('q29Option1'), t('q29Option2'), t('q29Option3')], image: require('@/assets/images/image5.png') },
    { type: 'animated', title: t('q30Title'), text: t('q30Text'), buttonText: t('continue'), image: require('@/assets/images/image17.png') },
    { type: 'animated', title: t('q31Title'), text: t('q31Text'), buttonText: t('continue'), image: require('@/assets/images/image7.png') },
    { type: 'animated', title: t('q32Title'), text: t('q32Text'), buttonText: t('continue'), image: require('@/assets/images/image8.png') },
    { type: 'animated', title: t('q33Title'), text: t('q33Text'), buttonText: t('continue'), image: require('@/assets/images/image9.png') },
    { type: 'animated', title: t('q34Title'), text: t('q34Text'), buttonText: t('continue'), image: require('@/assets/images/image10.png') },
    { type: 'animated', title: t('q35Title'), text: t('q35Text'), buttonText: t('continue'), image: require('@/assets/images/image11.png') },
    { type: 'animated', title: t('q36Title'), text: t('q36Text'), buttonText: t('continue'), image: require('@/assets/images/image12.png') },
    { type: 'loading', text: t('q37Text'), subText: t('q37SubText'), image: require('@/assets/images/image13.png') },
    { type: 'profile', title: t('q38Title'), text: t('q38Text'), subText: t('q38SubText'), buttonText: t('continue'), image: require('@/assets/images/image14.png') },
    { type: 'reviews', title: t('q39Title'), reviews: [t('q39Review1'), t('q39Review2'), t('q39Review3'), t('q39Review4')], buttonText: t('continue'), image: require('@/assets/images/image15.png') },
  ];

  const currentQuestion = questions[currentPage];

  useEffect(() => {
    if (currentQuestion.type === 'animated') {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }).start();
    }
  }, [currentPage]);

  useEffect(() => {
    if (currentQuestion.type === 'loading') {
      const interval = setInterval(() => {
        setLoadingProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => handleNext(), 500);
            return 100;
          }
          return prev + 1;
        });
      }, 100);
      return () => clearInterval(interval);
    }
  }, [currentPage]);

  const handleOptionSelect = (option: string) => {
    if (currentQuestion.multiSelect) {
      const currentAnswers = answers[currentPage] || [];
      const isSelected = currentAnswers.includes(option);
      
      if (isSelected) {
        setAnswers({
          ...answers,
          [currentPage]: currentAnswers.filter(a => a !== option),
        });
      } else {
        setAnswers({
          ...answers,
          [currentPage]: [...currentAnswers, option],
        });
      }
    } else {
      setAnswers({
        ...answers,
        [currentPage]: [option],
      });
    }
  };

  const handleTextInput = (text: string) => {
    setTextInputs({
      ...textInputs,
      [currentPage]: text,
    });
  };

  const handleNext = () => {
    if (currentPage < questions.length - 1) {
      setCurrentPage(currentPage + 1);
      setLoadingProgress(0);
      fadeAnim.setValue(0);
    } else {
      console.log('[Questionnaire] Completed with answers:', answers, textInputs);
      router.push('/auth/signup');
    }
  };

  const handleBack = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
      setLoadingProgress(0);
      fadeAnim.setValue(0);
    } else {
      router.back();
    }
  };

  const canProceed = () => {
    if (currentQuestion.type === 'intro' || currentQuestion.type === 'info' || currentQuestion.type === 'animated' || currentQuestion.type === 'loading' || currentQuestion.type === 'profile' || currentQuestion.type === 'reviews') {
      return true;
    }
    if (currentQuestion.type === 'text' || currentQuestion.type === 'date' || currentQuestion.type === 'commitment') {
      return textInputs[currentPage] && textInputs[currentPage].trim().length > 0;
    }
    return answers[currentPage] && answers[currentPage].length > 0;
  };

  const isOptionSelected = (option: string) => {
    return answers[currentPage]?.includes(option) || false;
  };

  const renderIntroPage = () => (
    <View style={styles.pageContainer}>
      <Image source={currentQuestion.image} style={styles.image} resizeMode="cover" />
      <View style={styles.contentContainer}>
        <Text style={styles.headline}>{currentQuestion.headline}</Text>
        <Text style={styles.infoText}>{currentQuestion.text}</Text>
        <TouchableOpacity style={styles.primaryButton} onPress={handleNext}>
          <LinearGradient colors={['#609C72', '#00450D']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.primaryButtonGradient}>
            <Text style={styles.primaryButtonText}>{currentQuestion.buttonText}</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderInfoPage = () => (
    <View style={styles.pageContainer}>
      <Image source={currentQuestion.image} style={styles.image} resizeMode="cover" />
      <View style={styles.contentContainer}>
        <Text style={styles.infoTextLarge}>{currentQuestion.text}</Text>
        <TouchableOpacity style={styles.primaryButton} onPress={handleNext}>
          <LinearGradient colors={['#609C72', '#00450D']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.primaryButtonGradient}>
            <Text style={styles.primaryButtonText}>{currentQuestion.buttonText}</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderQuestionPage = () => (
    <View style={styles.pageContainer}>
      <Image source={currentQuestion.image} style={styles.imageSmall} resizeMode="cover" />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.question}>{currentQuestion.question}</Text>
        {currentQuestion.multiSelect && (
          <Text style={styles.multiSelectHint}>{t('selectAllThatApply')}</Text>
        )}
        <View style={styles.optionsContainer}>
          {currentQuestion.options?.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.optionButton, isOptionSelected(option) && styles.optionButtonSelected]}
              onPress={() => handleOptionSelect(option)}
            >
              <Text style={[styles.optionText, isOptionSelected(option) && styles.optionTextSelected]}>
                {option}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );

  const renderTextInputPage = () => (
    <View style={styles.pageContainer}>
      <Image source={currentQuestion.image} style={styles.imageSmall} resizeMode="cover" />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.question}>{currentQuestion.question}</Text>
        <TextInput
          style={styles.textInput}
          placeholder={currentQuestion.placeholder}
          placeholderTextColor="#999"
          value={textInputs[currentPage] || ''}
          onChangeText={handleTextInput}
          autoCapitalize="words"
        />
        {currentQuestion.options && currentQuestion.options.length > 0 && (
          <View style={styles.optionsContainer}>
            {currentQuestion.options.map((option, index) => (
              <TouchableOpacity
                key={index}
                style={styles.optionButton}
                onPress={() => handleTextInput(option)}
              >
                <Text style={styles.optionText}>{option}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );

  const years = useMemo(() => {
    const currentYear = new Date().getFullYear();
    const arr: number[] = [];
    for (let i = currentYear; i >= currentYear - 20; i--) {
      arr.push(i);
    }
    return arr;
  }, []);

  const months = useMemo(() => [
    t('january') || 'January',
    t('february') || 'February',
    t('march') || 'March',
    t('april') || 'April',
    t('may') || 'May',
    t('june') || 'June',
    t('july') || 'July',
    t('august') || 'August',
    t('september') || 'September',
    t('october') || 'October',
    t('november') || 'November',
    t('december') || 'December',
  ], [t]);

  const daysInMonth = useMemo(() => {
    return new Date(selectedYear, selectedMonth + 1, 0).getDate();
  }, [selectedYear, selectedMonth]);

  const days = useMemo(() => {
    const arr: number[] = [];
    for (let i = 1; i <= daysInMonth; i++) {
      arr.push(i);
    }
    return arr;
  }, [daysInMonth]);

  const renderDateInputPage = () => (
    <View style={styles.pageContainer}>
      <Image source={currentQuestion.image} style={styles.imageSmall} resizeMode="cover" />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.question}>{currentQuestion.question}</Text>
        <TouchableOpacity 
          style={styles.dateInput} 
          onPress={() => {
            if (textInputs[currentPage]) {
              const parts = textInputs[currentPage].split('/');
              if (parts.length === 3) {
                const month = parseInt(parts[0]) - 1;
                const day = parseInt(parts[1]);
                const year = parseInt(parts[2]);
                setSelectedMonth(month);
                setSelectedDay(day);
                setSelectedYear(year);
              }
            }
            setShowDatePicker(true);
          }}
        >
          <CalendarIcon color="#609C72" size={24} />
          <Text style={[styles.dateInputText, textInputs[currentPage] && styles.dateInputTextFilled]}>
            {textInputs[currentPage] || currentQuestion.placeholder}
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {showDatePicker && (
        <View style={styles.pickerOverlay}>
          <View style={styles.pickerCard}>
            <View style={styles.pickerHeader}>
              <TouchableOpacity onPress={() => setShowDatePicker(false)}>
                <Text style={styles.pickerCancel}>{t('cancel')}</Text>
              </TouchableOpacity>
              <Text style={styles.pickerTitle}>{t('selectDate')}</Text>
              <TouchableOpacity onPress={() => {
                const dateStr = `${selectedMonth + 1}/${selectedDay}/${selectedYear}`;
                handleTextInput(dateStr);
                setShowDatePicker(false);
              }}>
                <Text style={styles.pickerSave}>{t('save')}</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.datePickerContainer}>
              <View style={styles.dateColumn}>
                <Text style={styles.dateColumnTitle}>{t('month') || 'Month'}</Text>
                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.dateColumnContent}>
                  {months.map((month, index) => (
                    <TouchableOpacity
                      key={index}
                      style={[styles.datePickerItem, selectedMonth === index && styles.datePickerItemActive]}
                      onPress={() => {
                        setSelectedMonth(index);
                        if (selectedDay > new Date(selectedYear, index + 1, 0).getDate()) {
                          setSelectedDay(new Date(selectedYear, index + 1, 0).getDate());
                        }
                      }}
                    >
                      <Text style={[styles.datePickerText, selectedMonth === index && styles.datePickerTextActive]}>
                        {month}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
              <View style={styles.dateColumn}>
                <Text style={styles.dateColumnTitle}>{t('day') || 'Day'}</Text>
                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.dateColumnContent}>
                  {days.map((day) => (
                    <TouchableOpacity
                      key={day}
                      style={[styles.datePickerItem, selectedDay === day && styles.datePickerItemActive]}
                      onPress={() => setSelectedDay(day)}
                    >
                      <Text style={[styles.datePickerText, selectedDay === day && styles.datePickerTextActive]}>
                        {day}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
              <View style={styles.dateColumn}>
                <Text style={styles.dateColumnTitle}>{t('year') || 'Year'}</Text>
                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.dateColumnContent}>
                  {years.map((year) => (
                    <TouchableOpacity
                      key={year}
                      style={[styles.datePickerItem, selectedYear === year && styles.datePickerItemActive]}
                      onPress={() => setSelectedYear(year)}
                    >
                      <Text style={[styles.datePickerText, selectedYear === year && styles.datePickerTextActive]}>
                        {year}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            </View>
          </View>
        </View>
      )}
    </View>
  );

  const renderCommitmentPage = () => (
    <View style={styles.pageContainer}>
      <Image source={currentQuestion.image} style={styles.image} resizeMode="cover" />
      <View style={styles.contentContainer}>
        <Text style={styles.infoTextLarge}>{currentQuestion.text}</Text>
        <View style={styles.quoteContainer}>
          <Text style={styles.quoteText}>{currentQuestion.quote}</Text>
        </View>
        <TextInput
          style={styles.textInput}
          placeholder={currentQuestion.placeholder}
          placeholderTextColor="#999"
          value={textInputs[currentPage] || ''}
          onChangeText={handleTextInput}
          autoCapitalize="words"
        />
        <TouchableOpacity
          style={[styles.primaryButton, !canProceed() && styles.primaryButtonDisabled]}
          onPress={handleNext}
          disabled={!canProceed()}
        >
          <LinearGradient
            colors={canProceed() ? ['#609C72', '#00450D'] : ['#999', '#666']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.primaryButtonGradient}
          >
            <Text style={styles.primaryButtonText}>{currentQuestion.buttonText}</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderAnimatedPage = () => (
    <Animated.View style={[styles.pageContainer, { opacity: fadeAnim }]}>
      <Image source={currentQuestion.image} style={styles.image} resizeMode="cover" />
      <View style={styles.contentContainer}>
        <Text style={styles.animatedTitle}>{currentQuestion.title}</Text>
        <Text style={styles.animatedText}>{currentQuestion.text}</Text>
        <TouchableOpacity style={styles.primaryButton} onPress={handleNext}>
          <LinearGradient colors={['#609C72', '#00450D']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.primaryButtonGradient}>
            <Text style={styles.primaryButtonText}>{currentQuestion.buttonText}</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );

  const renderLoadingPage = () => (
    <View style={styles.pageContainer}>
      <Image source={currentQuestion.image} style={styles.image} resizeMode="cover" />
      <View style={styles.contentContainer}>
        <Text style={styles.infoTextLarge}>{currentQuestion.text}</Text>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#609C72" />
          <View style={styles.loadingBar}>
            <View style={[styles.loadingBarFill, { width: `${loadingProgress}%` }]} />
          </View>
          <Text style={styles.loadingText}>{loadingProgress}%</Text>
        </View>
        <Text style={styles.loadingSubText}>{currentQuestion.subText}</Text>
      </View>
    </View>
  );

  const renderProfilePage = () => (
    <View style={styles.pageContainer}>
      <Image source={currentQuestion.image} style={styles.image} resizeMode="cover" />
      <View style={styles.contentContainer}>
        <Text style={styles.profileTitle}>{currentQuestion.title}</Text>
        <Text style={styles.profileText}>{currentQuestion.text}</Text>
        <Text style={styles.profileSubText}>{currentQuestion.subText}</Text>
        <Text style={styles.profileDate}>{new Date().toLocaleDateString()}</Text>
        <TouchableOpacity style={styles.primaryButton} onPress={handleNext}>
          <LinearGradient colors={['#609C72', '#00450D']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.primaryButtonGradient}>
            <Text style={styles.primaryButtonText}>{currentQuestion.buttonText}</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderReviewsPage = () => (
    <View style={styles.pageContainer}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContentReviews} showsVerticalScrollIndicator={false}>
        <Text style={styles.reviewsTitle}>{currentQuestion.title}</Text>
        {currentQuestion.reviews?.map((review, index) => (
          <View key={index} style={styles.reviewCard}>
            <Text style={styles.reviewText}>{review}</Text>
          </View>
        ))}
        <TouchableOpacity style={styles.primaryButton} onPress={handleNext}>
          <LinearGradient colors={['#609C72', '#00450D']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.primaryButtonGradient}>
            <Text style={styles.primaryButtonText}>{currentQuestion.buttonText}</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#fff4d6', '#e8d4a8']} style={styles.gradient}>
        <SafeAreaView style={styles.safeArea} edges={['top']}>
          <View style={styles.header}>
            <TouchableOpacity style={styles.backButton} onPress={handleBack}>
              <ArrowLeft color="#153A2A" size={24} />
            </TouchableOpacity>
          </View>

          {currentQuestion.type === 'intro' && renderIntroPage()}
          {currentQuestion.type === 'info' && renderInfoPage()}
          {(currentQuestion.type === 'single' || currentQuestion.type === 'multiple') && renderQuestionPage()}
          {currentQuestion.type === 'text' && renderTextInputPage()}
          {currentQuestion.type === 'date' && renderDateInputPage()}
          {currentQuestion.type === 'commitment' && renderCommitmentPage()}
          {currentQuestion.type === 'animated' && renderAnimatedPage()}
          {currentQuestion.type === 'loading' && renderLoadingPage()}
          {currentQuestion.type === 'profile' && renderProfilePage()}
          {currentQuestion.type === 'reviews' && renderReviewsPage()}

          {(currentQuestion.type === 'single' || currentQuestion.type === 'multiple' || currentQuestion.type === 'text' || currentQuestion.type === 'date') && (
            <View style={styles.footer}>
              <TouchableOpacity
                style={[styles.nextButton, !canProceed() && styles.nextButtonDisabled]}
                onPress={handleNext}
                disabled={!canProceed()}
              >
                <LinearGradient
                  colors={canProceed() ? ['#609C72', '#00450D'] : ['#999', '#666']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.nextButtonGradient}
                >
                  <Text style={styles.nextButtonText}>
                    {currentPage === questions.length - 1 ? t('finish') : t('next')}
                  </Text>
                  <ArrowRight color="#FFFFFF" size={20} />
                </LinearGradient>
              </TouchableOpacity>
            </View>
          )}
        </SafeAreaView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  pageContainer: {
    flex: 1,
  },
  image: {
    width: width,
    height: width * 0.6,
    borderRadius: 20,
  },
  imageSmall: {
    width: width,
    height: width * 0.4,
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 32,
    justifyContent: 'space-between',
  },
  headline: {
    fontSize: 28,
    fontWeight: '700' as const,
    color: '#153A2A',
    marginBottom: 16,
    lineHeight: 36,
  },
  infoText: {
    fontSize: 18,
    fontWeight: '400' as const,
    color: '#4A6B5A',
    lineHeight: 26,
    marginBottom: 24,
  },
  infoTextLarge: {
    fontSize: 22,
    fontWeight: '600' as const,
    color: '#153A2A',
    lineHeight: 32,
    textAlign: 'center',
    marginBottom: 24,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 100,
  },
  scrollContentReviews: {
    paddingHorizontal: 24,
    paddingVertical: 32,
    paddingBottom: 40,
  },
  question: {
    fontSize: 24,
    fontWeight: '700' as const,
    color: '#153A2A',
    marginBottom: 8,
    lineHeight: 32,
  },
  multiSelectHint: {
    fontSize: 14,
    fontWeight: '500' as const,
    color: '#609C72',
    marginBottom: 20,
  },
  optionsContainer: {
    gap: 12,
  },
  optionButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderWidth: 2,
    borderColor: '#E0E0E0',
  },
  optionButtonSelected: {
    borderColor: '#609C72',
    backgroundColor: '#F0F8F4',
  },
  optionText: {
    fontSize: 16,
    fontWeight: '500' as const,
    color: '#153A2A',
  },
  optionTextSelected: {
    color: '#609C72',
    fontWeight: '600' as const,
  },
  textInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    fontSize: 16,
    fontWeight: '500' as const,
    color: '#153A2A',
    marginTop: 16,
  },
  dateInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 16,
  },
  dateInputText: {
    fontSize: 16,
    fontWeight: '500' as const,
    color: '#999',
  },
  dateInputTextFilled: {
    color: '#153A2A',
  },
  quoteContainer: {
    backgroundColor: 'rgba(96, 156, 114, 0.1)',
    borderLeftWidth: 4,
    borderLeftColor: '#609C72',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginVertical: 20,
  },
  quoteText: {
    fontSize: 16,
    fontWeight: '500' as const,
    color: '#153A2A',
    fontStyle: 'italic',
    lineHeight: 24,
  },
  animatedTitle: {
    fontSize: 32,
    fontWeight: '700' as const,
    color: '#153A2A',
    marginBottom: 20,
    lineHeight: 40,
    textAlign: 'center',
  },
  animatedText: {
    fontSize: 18,
    fontWeight: '400' as const,
    color: '#4A6B5A',
    lineHeight: 28,
    textAlign: 'center',
    marginBottom: 24,
  },
  loadingContainer: {
    alignItems: 'center',
    gap: 16,
    marginVertical: 32,
  },
  loadingBar: {
    width: '100%',
    height: 8,
    backgroundColor: 'rgba(96, 156, 114, 0.2)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  loadingBarFill: {
    height: '100%',
    backgroundColor: '#609C72',
    borderRadius: 4,
  },
  loadingText: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: '#609C72',
  },
  loadingSubText: {
    fontSize: 16,
    fontWeight: '400' as const,
    color: '#4A6B5A',
    lineHeight: 24,
    textAlign: 'center',
  },
  profileTitle: {
    fontSize: 32,
    fontWeight: '700' as const,
    color: '#153A2A',
    marginBottom: 16,
    lineHeight: 40,
    textAlign: 'center',
  },
  profileText: {
    fontSize: 20,
    fontWeight: '600' as const,
    color: '#609C72',
    marginBottom: 12,
    textAlign: 'center',
  },
  profileSubText: {
    fontSize: 16,
    fontWeight: '400' as const,
    color: '#4A6B5A',
    marginBottom: 8,
    textAlign: 'center',
  },
  profileDate: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: '#153A2A',
    marginBottom: 32,
    textAlign: 'center',
  },
  reviewsTitle: {
    fontSize: 28,
    fontWeight: '700' as const,
    color: '#153A2A',
    marginBottom: 24,
    lineHeight: 36,
    textAlign: 'center',
  },
  reviewCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  reviewText: {
    fontSize: 15,
    fontWeight: '400' as const,
    color: '#153A2A',
    lineHeight: 24,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: 'rgba(255, 244, 214, 0.95)',
  },
  nextButton: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  nextButtonDisabled: {
    opacity: 0.5,
  },
  nextButtonGradient: {
    paddingVertical: 16,
    paddingHorizontal: 32,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  nextButtonText: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: '#FFFFFF',
  },
  primaryButton: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  primaryButtonDisabled: {
    opacity: 0.5,
  },
  primaryButtonGradient: {
    paddingVertical: 18,
    paddingHorizontal: 32,
    alignItems: 'center',
  },
  primaryButtonText: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: '#FFFFFF',
  },
  pickerOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    top: 0,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  pickerCard: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: '70%',
  },
  pickerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  pickerCancel: {
    color: '#6B7280',
    fontSize: 16,
    fontWeight: '600' as const,
  },
  pickerTitle: {
    color: '#153A2A',
    fontSize: 16,
    fontWeight: '800' as const,
  },
  pickerSave: {
    color: '#609C72',
    fontSize: 16,
    fontWeight: '700' as const,
  },
  pickerList: {
    padding: 12,
  },
  pickerItem: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    marginBottom: 8,
  },
  pickerItemActive: {
    backgroundColor: '#F0F8F4',
    borderColor: '#609C72',
  },
  pickerItemText: {
    fontSize: 16,
    color: '#153A2A',
  },
  pickerItemTextActive: {
    color: '#609C72',
    fontWeight: '800' as const,
  },
  datePickerContainer: {
    flexDirection: 'row',
    height: 300,
  },
  dateColumn: {
    flex: 1,
    borderRightWidth: 1,
    borderRightColor: '#E5E5E5',
  },
  dateColumnTitle: {
    fontSize: 14,
    fontWeight: '700' as const,
    color: '#609C72',
    textAlign: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
    backgroundColor: '#FFFFFF',
  },
  datePickerItem: {
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  datePickerItemActive: {
    backgroundColor: '#F0F8F4',
  },
  datePickerText: {
    fontSize: 16,
    color: '#153A2A',
  },
  datePickerTextActive: {
    color: '#609C72',
    fontWeight: '700' as const,
  },
  dateColumnContent: {
    paddingBottom: 80,
  },
});
