import { useState, useCallback, useMemo } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import createContextHook from '@nkzw/create-context-hook';

const QUESTIONNAIRE_KEY = 'questionnaire_answers';

export interface QuestionnaireAnswers {
  [key: number]: string[];
}

export const [QuestionnaireProvider, useQuestionnaire] = createContextHook(() => {
  const [answers, setAnswers] = useState<QuestionnaireAnswers>({});
  const [isCompleted, setIsCompleted] = useState(false);

  const saveAnswers = useCallback(async (newAnswers: QuestionnaireAnswers) => {
    try {
      setAnswers(newAnswers);
      await AsyncStorage.setItem(QUESTIONNAIRE_KEY, JSON.stringify(newAnswers));
      console.log('[Questionnaire] Answers saved:', newAnswers);
    } catch (error) {
      console.error('[Questionnaire] Error saving answers:', error);
    }
  }, []);

  const completeQuestionnaire = useCallback(async () => {
    setIsCompleted(true);
    console.log('[Questionnaire] Questionnaire completed');
  }, []);

  const clearAnswers = useCallback(async () => {
    try {
      setAnswers({});
      setIsCompleted(false);
      await AsyncStorage.removeItem(QUESTIONNAIRE_KEY);
      console.log('[Questionnaire] Answers cleared');
    } catch (error) {
      console.error('[Questionnaire] Error clearing answers:', error);
    }
  }, []);

  return useMemo(() => ({
    answers,
    isCompleted,
    saveAnswers,
    completeQuestionnaire,
    clearAnswers,
  }), [answers, isCompleted, saveAnswers, completeQuestionnaire, clearAnswers]);
});
