import styled from 'styled-components/native';

const Row = styled.View`
  flex-direction: row;
  gap: 12px;
`;

const Option = styled.Pressable<{ $active: boolean; $yes: boolean }>`
  flex: 1;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 16px;
  border-radius: ${({ theme }) => theme.radii.sm}px;
  background-color: ${({ theme, $active, $yes }) => {
    if (!$active) return theme.colors.gray.g6;
    return $yes ? theme.colors.green.light : theme.colors.red.light;
  }};
  border-width: 1px;
  border-color: ${({ theme, $active, $yes }) => {
    if (!$active) return 'transparent';
    return $yes ? theme.colors.green.dark : theme.colors.red.dark;
  }};
`;

const Dot = styled.View<{ $yes: boolean }>`
  width: 8px;
  height: 8px;
  border-radius: 4px;
  background-color: ${({ theme, $yes }) =>
    $yes ? theme.colors.green.dark : theme.colors.red.dark};
`;

const OptionLabel = styled.Text`
  font-family: ${({ theme }) => theme.fontFamily.bold};
  font-size: ${({ theme }) => theme.fontSizes.md}px;
  color: ${({ theme }) => theme.colors.gray.g1};
`;

const SectionLabel = styled.Text`
  font-family: ${({ theme }) => theme.fontFamily.bold};
  font-size: ${({ theme }) => theme.fontSizes.sm}px;
  color: ${({ theme }) => theme.colors.gray.g1};
  margin-bottom: 12px;
`;

const Wrap = styled.View`
  margin-bottom: 24px;
`;

type Props = {
  value: boolean;
  onChange: (withinDiet: boolean) => void;
};

export function DietToggle({ value, onChange }: Props) {
  return (
    <Wrap>
      <SectionLabel>Está dentro da dieta?</SectionLabel>
      <Row>
        <Option $active={value === true} $yes onPress={() => onChange(true)}>
          <Dot $yes />
          <OptionLabel>Sim</OptionLabel>
        </Option>
        <Option $active={value === false} $yes={false} onPress={() => onChange(false)}>
          <Dot $yes={false} />
          <OptionLabel>Não</OptionLabel>
        </Option>
      </Row>
    </Wrap>
  );
}
