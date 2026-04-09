import { SectionList } from 'react-native';
import styled from 'styled-components/native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowUpRight, Plus, User } from 'phosphor-react-native';
import { useMeals } from '../context/MealsContext';
import { groupMealsByDate } from '../utils/stats';
import type { RootStackParamList } from '../navigation/types';
import type { Meal } from '../types/meal';
import { PrimaryButton } from '../components/PrimaryButton';

const Screen = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.gray.g7};
`;

const TopBar = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding-horizontal: 24px;
  padding-bottom: 16px;
`;

const Logo = styled.Text`
  font-family: ${({ theme }) => theme.fontFamily.bold};
  font-size: ${({ theme }) => theme.fontSizes.lg}px;
  color: ${({ theme }) => theme.colors.gray.g1};
`;

const Avatar = styled.View`
  width: 40px;
  height: 40px;
  border-radius: 20px;
  border-width: 2px;
  border-color: ${({ theme }) => theme.colors.gray.g5};
  background-color: ${({ theme }) => theme.colors.gray.g6};
  align-items: center;
  justify-content: center;
`;

const StatsCard = styled.Pressable<{ $positive: boolean }>`
  margin-horizontal: 24px;
  border-radius: ${({ theme }) => theme.radii.xl}px;
  padding: 20px;
  background-color: ${({ theme, $positive }) =>
    $positive ? theme.colors.green.light : theme.colors.red.light};
  margin-bottom: 32px;
`;

const StatsHeaderRow = styled.View`
  flex-direction: row;
  justify-content: flex-end;
  margin-bottom: 8px;
`;

const PercentText = styled.Text<{ $positive: boolean }>`
  font-family: ${({ theme }) => theme.fontFamily.bold};
  font-size: ${({ theme }) => theme.fontSizes.xxl}px;
  color: ${({ theme, $positive }) =>
    $positive ? theme.colors.green.dark : theme.colors.red.dark};
  line-height: ${({ theme }) => theme.fontSizes.xxl * theme.lineHeightMult}px;
`;

const StatsSub = styled.Text<{ $positive: boolean }>`
  font-family: ${({ theme }) => theme.fontFamily.regular};
  font-size: ${({ theme }) => theme.fontSizes.md}px;
  color: ${({ theme, $positive }) =>
    $positive ? theme.colors.green.dark : theme.colors.red.dark};
  line-height: ${({ theme }) => theme.fontSizes.md * theme.lineHeightMult}px;
  margin-top: 8px;
`;

const AddWrap = styled.View`
  padding-horizontal: 24px;
  margin-bottom: 32px;
`;

const SectionTitle = styled.Text`
  font-family: ${({ theme }) => theme.fontFamily.bold};
  font-size: ${({ theme }) => theme.fontSizes.md}px;
  color: ${({ theme }) => theme.colors.gray.g1};
  margin-bottom: 12px;
  margin-top: 8px;
`;

const Row = styled.Pressable`
  flex-direction: row;
  align-items: center;
  background-color: ${({ theme }) => theme.colors.white};
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.gray.g5};
  border-radius: ${({ theme }) => theme.radii.md}px;
  padding: 14px 16px;
  margin-bottom: 8px;
`;

const TimeText = styled.Text`
  font-family: ${({ theme }) => theme.fontFamily.bold};
  font-size: ${({ theme }) => theme.fontSizes.md}px;
  color: ${({ theme }) => theme.colors.gray.g1};
  min-width: 52px;
`;

const Divider = styled.View`
  width: 1px;
  height: 20px;
  background-color: ${({ theme }) => theme.colors.gray.g5};
  margin-horizontal: 14px;
`;

const MealName = styled.Text`
  flex: 1;
  font-family: ${({ theme }) => theme.fontFamily.regular};
  font-size: ${({ theme }) => theme.fontSizes.md}px;
  color: ${({ theme }) => theme.colors.gray.g2};
`;

const StatusDot = styled.View<{ $ok: boolean }>`
  width: 14px;
  height: 14px;
  border-radius: 7px;
  background-color: ${({ theme, $ok }) =>
    $ok ? theme.colors.green.dark : theme.colors.red.dark};
`;

const EmptyText = styled.Text`
  font-family: ${({ theme }) => theme.fontFamily.regular};
  font-size: ${({ theme }) => theme.fontSizes.sm}px;
  color: ${({ theme }) => theme.colors.gray.g4};
  text-align: center;
  margin-top: 24px;
  padding-horizontal: 24px;
`;

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function HomeScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<Nav>();
  const { meals, stats, hydrated } = useMeals();

  const sections = groupMealsByDate(meals);
  const positive =
    stats.total === 0 ? true : stats.percentWithin >= stats.percentOutside;

  const pct = stats.total === 0 ? '0' : stats.percentWithin.toFixed(2);

  const renderItem = ({ item }: { item: Meal }) => (
    <Row
      onPress={() => navigation.navigate('MealDetail', { mealId: item.id })}
      style={({ pressed }) => ({ opacity: pressed ? 0.92 : 1 })}
    >
      <TimeText>{item.time}</TimeText>
      <Divider />
      <MealName numberOfLines={1}>{item.name}</MealName>
      <StatusDot $ok={item.withinDiet} />
    </Row>
  );

  return (
    <Screen style={{ paddingTop: insets.top + 8 }}>
      <TopBar>
        <Logo>Daily Diet</Logo>
        <Avatar>
          <User size={22} color="#5C6265" weight="bold" />
        </Avatar>
      </TopBar>

      <StatsCard
        $positive={positive}
        onPress={() => navigation.navigate('Statistics')}
        style={({ pressed }) => ({ opacity: pressed ? 0.95 : 1 })}
      >
        <StatsHeaderRow>
          <ArrowUpRight
            size={24}
            color={positive ? '#639339' : '#BF3B44'}
            weight="bold"
          />
        </StatsHeaderRow>
        <PercentText $positive={positive}>{pct}%</PercentText>
        <StatsSub $positive={positive}>das refeições dentro da dieta.</StatsSub>
      </StatsCard>

      <AddWrap>
        <PrimaryButton
          children="Nova refeição"
          onPress={() => navigation.navigate('MealForm', {})}
          icon={<Plus size={22} color="#FFFFFF" weight="bold" />}
        />
      </AddWrap>

      {!hydrated ? (
        <EmptyText>Carregando…</EmptyText>
      ) : (
        <SectionList
          sections={sections}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          renderSectionHeader={({ section: { title } }) => (
            <SectionTitle>{title}</SectionTitle>
          )}
          contentContainerStyle={{
            paddingHorizontal: 24,
            paddingBottom: insets.bottom + 32,
          }}
          stickySectionHeadersEnabled={false}
          ListEmptyComponent={
            <EmptyText>Nenhuma refeição cadastrada. Toque em Nova refeição.</EmptyText>
          }
        />
      )}
    </Screen>
  );
}
