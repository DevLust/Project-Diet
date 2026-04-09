import styled from 'styled-components/native';
import type { ReactNode } from 'react';

const Wrapper = styled.Pressable`
  background-color: ${({ theme }) => theme.colors.white};
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.gray.g2};
  border-radius: ${({ theme }) => theme.radii.sm}px;
  padding: 16px 20px;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 10px;
`;

const Label = styled.Text`
  font-family: ${({ theme }) => theme.fontFamily.bold};
  font-size: ${({ theme }) => theme.fontSizes.md}px;
  color: ${({ theme }) => theme.colors.gray.g2};
  line-height: ${({ theme }) => theme.fontSizes.md * theme.lineHeightMult}px;
`;

type Props = {
  children: string;
  onPress: () => void;
  icon?: ReactNode;
};

export function OutlineButton({ children, onPress, icon }: Props) {
  return (
    <Wrapper
      onPress={onPress}
      style={({ pressed }) => ({ opacity: pressed ? 0.88 : 1 })}
    >
      {icon}
      <Label>{children}</Label>
    </Wrapper>
  );
}
