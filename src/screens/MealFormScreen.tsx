import { useEffect, useMemo, useRef, useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import styled from 'styled-components/native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft } from 'phosphor-react-native';
import { useMeals } from '../context/MealsContext';
import type { RootStackParamList } from '../navigation/types';
import type { Meal } from '../types/meal';
import { FormField } from '../components/FormField';
import { DietToggle } from '../components/DietToggle';
import { PrimaryButton } from '../components/PrimaryButton';

function toISODate(d: Date): string {
  const y = d.getFullYear();
  const m = `${d.getMonth() + 1}`.padStart(2, '0');
  const day = `${d.getDate()}`.padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function parseISODate(s: string): Date {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

function dateFromTimeString(time: string): Date {
  const [h, mi] = time.split(':').map((x) => parseInt(x, 10));
  const d = new Date();
  d.setHours(Number.isFinite(h) ? h : 0, Number.isFinite(mi) ? mi : 0, 0, 0);
  return d;
}

function formatTime(d: Date): string {
  return `${d.getHours().toString().padStart(2, '0')}:${d
    .getMinutes()
    .toString()
    .padStart(2, '0')}`;
}

const Screen = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.gray.g7};
`;

const Header = styled.View`
  background-color: ${({ theme }) => theme.colors.gray.g5};
  padding-horizontal: 16px;
  padding-bottom: 20px;
  flex-direction: row;
  align-items: center;
  justify-content: center;
`;

const BackBtn = styled.Pressable`
  position: absolute;
  left: 16px;
  width: 40px;
  height: 40px;
  border-radius: 20px;
  background-color: rgba(255, 255, 255, 0.6);
  align-items: center;
  justify-content: center;
`;

const HeaderTitle = styled.Text`
  font-family: ${({ theme }) => theme.fontFamily.bold};
  font-size: ${({ theme }) => theme.fontSizes.lg}px;
  color: ${({ theme }) => theme.colors.gray.g1};
`;

const Body = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.white};
  border-top-left-radius: ${({ theme }) => theme.radii.xl}px;
  border-top-right-radius: ${({ theme }) => theme.radii.xl}px;
  margin-top: -12px;
  padding: 24px;
`;

const Row2 = styled.View`
  flex-direction: row;
  gap: 12px;
`;

const Half = styled.View`
  flex: 1;
`;

const MiniLabel = styled.Text`
  font-family: ${({ theme }) => theme.fontFamily.bold};
  font-size: ${({ theme }) => theme.fontSizes.sm}px;
  color: ${({ theme }) => theme.colors.gray.g1};
  margin-bottom: 8px;
`;

const FakeInput = styled.Pressable<{ $error?: boolean }>`
  background-color: ${({ theme }) => theme.colors.white};
  border-width: 1px;
  border-color: ${({ theme, $error }) =>
    $error ? theme.colors.red.dark : theme.colors.gray.g5};
  border-radius: ${({ theme }) => theme.radii.sm}px;
  padding: 14px 16px;
  margin-bottom: 24px;
`;

const FakeInputText = styled.Text`
  font-family: ${({ theme }) => theme.fontFamily.regular};
  font-size: ${({ theme }) => theme.fontSizes.md}px;
  color: ${({ theme }) => theme.colors.gray.g1};
`;

type Nav = NativeStackNavigationProp<RootStackParamList>;
type R = RouteProp<RootStackParamList, 'MealForm'>;

export function MealFormScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<Nav>();
  const route = useRoute<R>();
  const { addMeal, updateMeal, meals } = useMeals();

  const mealId = route.params.mealId;
  const isEdit = !!mealId;

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [withinDiet, setWithinDiet] = useState(true);
  const [dateVal, setDateVal] = useState(() => new Date());
  const [timeVal, setTimeVal] = useState(() => new Date());
  const [showDate, setShowDate] = useState(false);
  const [showTime, setShowTime] = useState(false);
  const [touched, setTouched] = useState(false);
  const seededForMealId = useRef<string | null>(null);

  useEffect(() => {
    seededForMealId.current = null;
    if (!mealId) {
      setName('');
      setDescription('');
      setWithinDiet(true);
      setDateVal(new Date());
      setTimeVal(new Date());
      setTouched(false);
    }
  }, [mealId]);

  useEffect(() => {
    if (!mealId) return;
    if (seededForMealId.current === mealId) return;
    const m = meals.find((x) => x.id === mealId);
    if (!m) return;
    seededForMealId.current = mealId;
    setName(m.name);
    setDescription(m.description);
    setWithinDiet(m.withinDiet);
    setDateVal(parseISODate(m.date));
    setTimeVal(dateFromTimeString(m.time));
  }, [mealId, meals]);

  const dateStr = useMemo(() => toISODate(dateVal), [dateVal]);
  const timeStr = useMemo(() => formatTime(timeVal), [timeVal]);

  const errors = useMemo(() => {
    const e: { name?: boolean; description?: boolean; date?: boolean; time?: boolean } = {};
    if (!name.trim()) e.name = true;
    if (!description.trim()) e.description = true;
    if (!dateStr) e.date = true;
    if (!timeStr) e.time = true;
    return e;
  }, [name, description, dateStr, timeStr]);

  const invalid = Object.keys(errors).length > 0 && touched;

  const onSubmit = () => {
    setTouched(true);
    if (!name.trim() || !description.trim()) {
      Alert.alert('Campos obrigatórios', 'Preencha nome e descrição.');
      return;
    }

    const payload: Meal = {
      id: mealId ?? '',
      name: name.trim(),
      description: description.trim(),
      date: dateStr,
      time: timeStr,
      withinDiet,
    };

    if (isEdit) {
      updateMeal(payload);
      navigation.goBack();
    } else {
      addMeal({ ...payload, id: '' });
      navigation.replace('Feedback', { withinDiet });
    }
  };

  const displayDate = `${dateVal.getDate().toString().padStart(2, '0')}.${(
    dateVal.getMonth() + 1
  )
    .toString()
    .padStart(2, '0')}.${dateVal.getFullYear().toString().slice(-2)}`;

  return (
    <Screen>
      <Header style={{ paddingTop: insets.top + 8 }}>
        <BackBtn
          onPress={() => navigation.goBack()}
          style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1 })}
        >
          <ArrowLeft size={22} color="#333638" weight="bold" />
        </BackBtn>
        <HeaderTitle>{isEdit ? 'Editar refeição' : 'Nova refeição'}</HeaderTitle>
      </Header>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <Body>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
          >
            <FormField
              label="Nome"
              value={name}
              onChangeText={setName}
              placeholder="Ex: Sanduíche"
              error={invalid && !!errors.name}
            />
            <FormField
              label="Descrição"
              value={description}
              onChangeText={setDescription}
              placeholder="Descreva a refeição"
              multiline
              error={invalid && !!errors.description}
            />

            <Row2>
              <Half>
                <MiniLabel>Data</MiniLabel>
                <FakeInput
                  $error={invalid && !!errors.date}
                  onPress={() => setShowDate(true)}
                >
                  <FakeInputText>{displayDate}</FakeInputText>
                </FakeInput>
              </Half>
              <Half>
                <MiniLabel>Hora</MiniLabel>
                <FakeInput
                  $error={invalid && !!errors.time}
                  onPress={() => setShowTime(true)}
                >
                  <FakeInputText>{timeStr}</FakeInputText>
                </FakeInput>
              </Half>
            </Row2>

            <DietToggle value={withinDiet} onChange={setWithinDiet} />

            <PrimaryButton
              children={isEdit ? 'Salvar alterações' : 'Cadastrar refeição'}
              onPress={onSubmit}
            />
          </ScrollView>
        </Body>
      </KeyboardAvoidingView>

      {showDate && (
        <DateTimePicker
          value={dateVal}
          mode="date"
          display="default"
          onChange={(_, d) => {
            if (Platform.OS === 'android') setShowDate(false);
            if (d) {
              setDateVal(d);
              if (Platform.OS === 'ios') setShowDate(false);
            }
          }}
        />
      )}
      {showTime && (
        <DateTimePicker
          value={timeVal}
          mode="time"
          display="default"
          is24Hour
          onChange={(_, d) => {
            if (Platform.OS === 'android') setShowTime(false);
            if (d) {
              setTimeVal(d);
              if (Platform.OS === 'ios') setShowTime(false);
            }
          }}
        />
      )}
    </Screen>
  );
}
