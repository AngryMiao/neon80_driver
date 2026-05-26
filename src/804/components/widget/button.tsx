import styled from 'styled-components';

export const MyButton = styled.div`
  width: 92px;
  height: 32px;
  display: flex;
  border: 1px solid var(--thirdly-color);
  border-radius: 1000px;
  cursor: pointer;
  justify-content: center;
  align-items: center;
  &:hover {
    background: linear-gradient(to right, #4A38F3, #8343FF);
    border-color: var(--thirdly-color);
  }
`;

export const MyButton2 = styled.div`
  width: 30px;
  height: 30px;
  display: flex;
  border: 1px solid var(--thirdly-color);
  border-radius: 1000px;
  cursor: pointer;
  justify-content: center;
  align-items: center;
`;
