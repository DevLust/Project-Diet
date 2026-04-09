import styled from 'styled-components/native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CheckCircle, XCircle } from 'phosphor-react-native';
import type { RootStackParamList } from '../navigation/types';
import { PrimaryButton } from '../components/PrimaryButton';

const Screen = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.white};
  padding-horizontal: 24px;
  justify-content: center;
`;

const Title = styled.Text<{ $ok: boolean }>`
  font-family: ${({ theme }) => theme.fontFamily.bold};
  font-size: ${({ theme }) => theme.fontSizes.xl}px;
  color: ${({ theme, $ok }) =>
    $ok ? theme.colors.green.dark : theme.colors.red.dark};
  text-align: center;
  margin-bottom: 16px;
  line-height: ${({ theme }) => theme.fontSizes.xl * theme.lineHeightMult}px;
`;

const Message = styled.Text`
  font-family: ${({ theme }) => theme.fontFamily.regular};
  font-size: ${({ theme }) => theme.fontSizes.md}px;
  color: ${({ theme }) => theme.colors.gray.g2};
  text-align: center;
  line-height: ${({ theme }) => theme.fontSizes.md * theme.lineHeightMult}px;
  margin-bottom: 40px;
`;

const ArtWrap = styled.View`
  align-items: center;
  margin-bottom: 48px;
`;

type Nav = NativeStackNavigationProp<RootStackParamList>;
type R = RouteProp<RootStackParamList, 'Feedback'>;

export function FeedbackScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<Nav>();
  const { params } = useRoute<R>();
  const ok = params.withinDiet;

  const goHome = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Home' }],
    });
  };

  return (
    <Screen style={{ paddingTop: insets.top + 24, paddingBottom: insets.bottom + 24 }}>
      <Title $ok={ok}>{ok ? 'Continue assim!' : 'Que pena!'}</Title>
      <Message>
        {ok
          ? 'Você continua dentro da dieta. Muito bem! Continue assim e mantenha seus objetivos em dia.'
          : 'Você saiu um pouco da dieta dessa vez, mas é importante seguir tentando. Não desista!'}
      </Message>
      <ArtWrap>
        {ok ? (
          <CheckCircle size={160} color="#639339" weight="fill" />
        ) : (
          <XCircle size={160} color="#BF3B44" weight="fill" />
        )}
      </ArtWrap>
      <PrimaryButton children="Ir para a página inicial" onPress={goHome} />
    </Screen>
  );
}
