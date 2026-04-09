import styled from 'styled-components/native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native';
import { ArrowLeft } from 'phosphor-react-native';
import { useMeals } from '../context/MealsContext';
import type { RootStackParamList } from '../navigation/types';

const Screen = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.gray.g7};
`;

const Header = styled.View<{ $positive: boolean }>`
  padding-horizontal: 24px;
  padding-bottom: 48px;
  background-color: ${({ theme, $positive }) =>
    $positive ? theme.colors.green.light : theme.colors.red.light};
`;

const BackBtn = styled.Pressable`
  width: 40px;
  height: 40px;
  border-radius: 20px;
  background-color: rgba(255, 255, 255, 0.35);
  align-items: center;
  justify-content: center;
  margin-bottom: 24px;
`;

const Percent = styled.Text<{ $positive: boolean }>`
  font-family: ${({ theme }) => theme.fontFamily.bold};
  font-size: ${({ theme }) => theme.fontSizes.xxl}px;
  color: ${({ theme, $positive }) =>
    $positive ? theme.colors.green.dark : theme.colors.red.dark};
  line-height: ${({ theme }) => theme.fontSizes.xxl * theme.lineHeightMult}px;
`;

const Sub = styled.Text<{ $positive: boolean }>`
  font-family: ${({ theme }) => theme.fontFamily.regular};
  font-size: ${({ theme }) => theme.fontSizes.md}px;
  color: ${({ theme, $positive }) =>
    $positive ? theme.colors.green.dark : theme.colors.red.dark};
  margin-top: 8px;
  line-height: ${({ theme }) => theme.fontSizes.md * theme.lineHeightMult}px;
`;

const Sheet = styled.View`
  flex: 1;
  margin-top: -28px;
  background-color: ${({ theme }) => theme.colors.white};
  border-top-left-radius: ${({ theme }) => theme.radii.xl}px;
  border-top-right-radius: ${({ theme }) => theme.radii.xl}px;
  padding: 24px;
`;

const SheetTitle = styled.Text`
  font-family: ${({ theme }) => theme.fontFamily.bold};
  font-size: ${({ theme }) => theme.fontSizes.lg}px;
  color: ${({ theme }) => theme.colors.gray.g1};
  margin-bottom: 24px;
`;

const Card = styled.View<{ $bg?: string }>`
  background-color: ${({ theme, $bg }) => $bg ?? theme.colors.gray.g6};
  border-radius: ${({ theme }) => theme.radii.md}px;
  padding: 20px;
  margin-bottom: 12px;
`;

const CardLabel = styled.Text`
  font-family: ${({ theme }) => theme.fontFamily.regular};
  font-size: ${({ theme }) => theme.fontSizes.sm}px;
  color: ${({ theme }) => theme.colors.gray.g2};
  margin-bottom: 8px;
`;

const CardValue = styled.Text`
  font-family: ${({ theme }) => theme.fontFamily.bold};
  font-size: ${({ theme }) => theme.fontSizes.xl}px;
  color: ${({ theme }) => theme.colors.gray.g1};
`;

const Row2 = styled.View`
  flex-direction: row;
  gap: 12px;
`;

const Half = styled.View`
  flex: 1;
`;

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function StatisticsScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<Nav>();
  const { stats } = useMeals();

  const positive =
    stats.total === 0 ? true : stats.percentWithin >= stats.percentOutside;
  const pct = stats.total === 0 ? '0' : stats.percentWithin.toFixed(2);
  const pctOut = stats.total === 0 ? '0' : stats.percentOutside.toFixed(2);

  return (
    <Screen>
      <Header $positive={positive} style={{ paddingTop: insets.top + 12 }}>
        <BackBtn
          onPress={() => navigation.goBack()}
          style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}
        >
          <ArrowLeft size={22} color="#333638" weight="bold" />
        </BackBtn>
        <Percent $positive={positive}>{pct}%</Percent>
        <Sub $positive={positive}>das refeições dentro da dieta.</Sub>
      </Header>

      <Sheet>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
        >
          <SheetTitle>Estatísticas gerais</SheetTitle>

          <Card>
            <CardLabel>melhor sequência de pratos dentro da dieta</CardLabel>
            <CardValue>{stats.bestStreak}</CardValue>
          </Card>

          <Card>
            <CardLabel>refeições registradas</CardLabel>
            <CardValue>{stats.total}</CardValue>
          </Card>

          <Row2>
            <Half>
              <Card $bg="#E5F0DB">
                <CardLabel>refeições dentro da dieta</CardLabel>
                <CardValue style={{ color: '#639339' }}>{stats.within}</CardValue>
              </Card>
            </Half>
            <Half>
              <Card $bg="#F4E6E7">
                <CardLabel>refeições fora da dieta</CardLabel>
                <CardValue style={{ color: '#BF3B44' }}>{stats.outside}</CardValue>
              </Card>
            </Half>
          </Row2>

          <Card style={{ marginTop: 4 }}>
            <CardLabel>percentual fora da dieta</CardLabel>
            <CardValue>{pctOut}%</CardValue>
          </Card>
        </ScrollView>
      </Sheet>
    </Screen>
  );
}
