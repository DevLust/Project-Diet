import styled from 'styled-components/native';
import type { TextInputProps } from 'react-native';

const Label = styled.Text`
  font-family: ${({ theme }) => theme.fontFamily.bold};
  font-size: ${({ theme }) => theme.fontSizes.sm}px;
  color: ${({ theme }) => theme.colors.gray.g1};
  margin-bottom: 8px;
`;

const InputBox = styled.TextInput<{ $multiline?: boolean; $error?: boolean }>`
  font-family: ${({ theme }) => theme.fontFamily.regular};
  font-size: ${({ theme }) => theme.fontSizes.md}px;
  color: ${({ theme }) => theme.colors.gray.g1};
  background-color: ${({ theme }) => theme.colors.white};
  border-width: 1px;
  border-color: ${({ theme, $error }) =>
    $error ? theme.colors.red.dark : theme.colors.gray.g5};
  border-radius: ${({ theme }) => theme.radii.sm}px;
  padding: 14px 16px;
  min-height: ${({ $multiline }) => ($multiline ? 120 : 48)}px;
  text-align-vertical: ${({ $multiline }) => ($multiline ? 'top' : 'center')};
`;

const FieldWrap = styled.View`
  margin-bottom: 24px;
`;

type Props = TextInputProps & {
  label: string;
  error?: boolean;
};

export function FormField({ label, error, multiline, ...rest }: Props) {
  return (
    <FieldWrap>
      <Label>{label}</Label>
      <InputBox
        $multiline={!!multiline}
        $error={error}
        multiline={multiline}
        placeholderTextColor="#B9BBBC"
        {...rest}
      />
    </FieldWrap>
  );
}
