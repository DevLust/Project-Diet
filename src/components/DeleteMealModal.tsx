import { Modal, View, StyleSheet } from 'react-native';
import styled from 'styled-components/native';
import { PrimaryButton } from './PrimaryButton';
import { OutlineButton } from './OutlineButton';

const Box = styled.View`
  background-color: ${({ theme }) => theme.colors.white};
  border-radius: ${({ theme }) => theme.radii.lg}px;
  padding: 24px;
`;

const Message = styled.Text`
  font-family: ${({ theme }) => theme.fontFamily.bold};
  font-size: ${({ theme }) => theme.fontSizes.md}px;
  color: ${({ theme }) => theme.colors.gray.g1};
  text-align: center;
  margin-bottom: 24px;
  line-height: ${({ theme }) => theme.fontSizes.md * theme.lineHeightMult}px;
`;

const BtnRow = styled.View`
  flex-direction: row;
  gap: 12px;
`;

const FlexBtn = styled.View`
  flex: 1;
`;

type Props = {
  visible: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

export function DeleteMealModal({ visible, onCancel, onConfirm }: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.backdrop}>
        <Box>
          <Message>Deseja realmente excluir o registro da refeição?</Message>
          <BtnRow>
            <FlexBtn>
              <OutlineButton children="Cancelar" onPress={onCancel} />
            </FlexBtn>
            <FlexBtn>
              <PrimaryButton children="Sim, excluir" onPress={onConfirm} />
            </FlexBtn>
          </BtnRow>
        </Box>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(27, 29, 30, 0.45)',
    justifyContent: 'center',
    padding: 24,
  },
});
