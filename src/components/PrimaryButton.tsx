import styled from 'styled-components/native';
import { ActivityIndicator } from 'react-native';
import type { ReactNode } from 'react';

const Wrapper = styled.Pressable<{ $disabled?: boolean }>`
  background-color: ${({ theme }) => theme.colors.gray.g2};
  border-radius: ${({ theme }) => theme.radii.sm}px;
  padding: 16px 20px;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 10px;
  opacity: ${({ $disabled }) => ($disabled ? 0.5 : 1)};
`;

const Label = styled.Text`
  font-family: ${({ theme }) => theme.fontFamily.bold};
  font-size: ${({ theme }) => theme.fontSizes.md}px;
  color: ${({ theme }) => theme.colors.white};
  line-height: ${({ theme }) => theme.fontSizes.md * theme.lineHeightMult}px;
`;

type Props = {
  children: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  icon?: ReactNode;
};

export function PrimaryButton({ children, onPress, loading, disabled, icon }: Props) {
  const isDisabled = disabled || loading;
  return (
    <Wrapper
      onPress={onPress}
      disabled={isDisabled}
      $disabled={isDisabled}
      style={({ pressed }) => ({ opacity: pressed && !isDisabled ? 0.88 : isDisabled ? 0.5 : 1 })}
    >
      {loading ? (
        <ActivityIndicator color="#FFFFFF" />
      ) : (
        <>
          {icon}
          <Label>{children}</Label>
        </>
      )}
    </Wrapper>
  );
}
