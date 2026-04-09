import { useState } from 'react';
import styled from 'styled-components/native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScrollView, View } from 'react-native';
import { ArrowLeft, PencilSimple, Trash } from 'phosphor-react-native';
import { useMeals } from '../context/MealsContext';
import type { RootStackParamList } from '../navigation/types';
import { PrimaryButton } from '../components/PrimaryButton';
import { OutlineButton } from '../components/OutlineButton';
import { DeleteMealModal } from '../components/DeleteMealModal';
import { formatSectionDate } from '../utils/stats';

const Screen = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.gray.g7};
`;

const Header = styled.View<{ $ok: boolean }>`
  padding-horizontal: 24px;
  padding-bottom: 40px;
  background-color: ${({ theme, $ok }) =>
    $ok ? theme.colors.green.light : theme.colors.red.light};
`;

const BackBtn = styled.Pressable`
  width: 40px;
  height: 40px;
  border-radius: 20px;
  background-color: rgba(255, 255, 255, 0.35);
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
`;

const HeaderTitle = styled.Text<{ $ok: boolean }>`
  font-family: ${({ theme }) => theme.fontFamily.bold};
  font-size: ${({ theme }) => theme.fontSizes.lg}px;
  color: ${({ theme, $ok }) =>
    $ok ? theme.colors.green.dark : theme.colors.red.dark};
`;

const Sheet = styled.View`
  flex: 1;
  margin-top: -24px;
  background-color: ${({ theme }) => theme.colors.white};
  border-top-left-radius: ${({ theme }) => theme.radii.xl}px;
  border-top-right-radius: ${({ theme }) => theme.radii.xl}px;
  padding-top: 24px;
  padding-horizontal: 24px;
`;

const Name = styled.Text`
  font-family: ${({ theme }) => theme.fontFamily.bold};
  font-size: ${({ theme }) => theme.fontSizes.xl}px;
  color: ${({ theme }) => theme.colors.gray.g1};
  margin-bottom: 12px;
`;

const Desc = styled.Text`
  font-family: ${({ theme }) => theme.fontFamily.regular};
  font-size: ${({ theme }) => theme.fontSizes.md}px;
  color: ${({ theme }) => theme.colors.gray.g2};
  line-height: ${({ theme }) => theme.fontSizes.md * theme.lineHeightMult}px;
  margin-bottom: 24px;
`;

const Label = styled.Text`
  font-family: ${({ theme }) => theme.fontFamily.bold};
  font-size: ${({ theme }) => theme.fontSizes.sm}px;
  color: ${({ theme }) => theme.colors.gray.g1};
  margin-bottom: 6px;
`;

const Value = styled.Text`
  font-family: ${({ theme }) => theme.fontFamily.regular};
  font-size: ${({ theme }) => theme.fontSizes.md}px;
  color: ${({ theme }) => theme.colors.gray.g2};
  margin-bottom: 20px;
`;

const Pill = styled.View`
  flex-direction: row;
  align-items: center;
  align-self: flex-start;
  gap: 8px;
  background-color: ${({ theme }) => theme.colors.gray.g6};
  padding: 8px 14px;
  border-radius: ${({ theme }) => theme.radii.full}px;
  margin-bottom: 24px;
`;

const PillDot = styled.View<{ $ok: boolean }>`
  width: 8px;
  height: 8px;
  border-radius: 4px;
  background-color: ${({ theme, $ok }) =>
    $ok ? theme.colors.green.dark : theme.colors.red.dark};
`;

const PillText = styled.Text`
  font-family: ${({ theme }) => theme.fontFamily.bold};
  font-size: ${({ theme }) => theme.fontSizes.sm}px;
  color: ${({ theme }) => theme.colors.gray.g2};
`;

const Actions = styled.View`
  gap: 12px;
  padding-bottom: 8px;
`;

type Nav = NativeStackNavigationProp<RootStackParamList>;
type R = RouteProp<RootStackParamList, 'MealDetail'>;

export function MealDetailScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<Nav>();
  const route = useRoute<R>();
  const { getMealById, removeMeal } = useMeals();
  const [deleteOpen, setDeleteOpen] = useState(false);

  const meal = getMealById(route.params.mealId);

  if (!meal) {
    return (
      <Screen style={{ paddingTop: insets.top }}>
        <Sheet>
          <Name>Refeição não encontrada.</Name>
          <PrimaryButton children="Voltar" onPress={() => navigation.goBack()} />
        </Sheet>
      </Screen>
    );
  }

  const ok = meal.withinDiet;

  return (
    <Screen>
      <Header $ok={ok} style={{ paddingTop: insets.top + 12 }}>
        <BackBtn
          onPress={() => navigation.goBack()}
          style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}
        >
          <ArrowLeft size={22} color="#333638" weight="bold" />
        </BackBtn>
        <HeaderTitle $ok={ok}>Refeição</HeaderTitle>
      </Header>

      <Sheet>
        <ScrollView
          style={{ flex: 1 }}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 16 }}
        >
          <Name>{meal.name}</Name>
          <Desc>{meal.description || '—'}</Desc>

          <Label>Data e hora</Label>
          <Value>
            {formatSectionDate(meal.date)} às {meal.time}
          </Value>

          <Pill>
            <PillDot $ok={ok} />
            <PillText>{ok ? 'dentro da dieta' : 'fora da dieta'}</PillText>
          </Pill>
        </ScrollView>

        <View style={{ paddingBottom: insets.bottom + 16 }}>
          <Actions>
            <PrimaryButton
              children="Editar refeição"
              onPress={() =>
                navigation.navigate('MealForm', { mealId: meal.id })
              }
              icon={<PencilSimple size={20} color="#FFFFFF" weight="bold" />}
            />
            <OutlineButton
              children="Excluir refeição"
              onPress={() => setDeleteOpen(true)}
              icon={<Trash size={20} color="#333638" weight="bold" />}
            />
          </Actions>
        </View>
      </Sheet>

      <DeleteMealModal
        visible={deleteOpen}
        onCancel={() => setDeleteOpen(false)}
        onConfirm={() => {
          removeMeal(meal.id);
          setDeleteOpen(false);
          navigation.reset({ index: 0, routes: [{ name: 'Home' }] });
        }}
      />
    </Screen>
  );
}
