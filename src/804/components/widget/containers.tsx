import styled from 'styled-components';

export const Row = styled.div`
  display: flex;
  flex-direction:row;
  justify-content: flex-start;
  align-items: center;
`;

export const Column = styled.div`
  display: flex;
  flex-direction:column;
  overflow: auto;
  justify-content: flex-start;
  align-items: center;
`;

export const Pane = styled.div`
  height: calc(100vh - 20px);
  flex: 1;
  background: var(--primary-color);
  display: flex;
  flex-direction:column;
  overflow: auto;
  justify-content: center;
  align-items: center;
`;


export const Pane2 = styled.div`
  background: var(--thirdly-color);
  //display: flex;
  //flex: 1;
  //flex-direction:column;
  height: 2000px;
  width: 20px;
  overflow: auto;
  //justify-content: flex-start;
  //align-items: center;
`;

export const SquareWrapper = styled.div`
  position: relative;
  //width: 6px;
  //height: 5px;
  width: 14px;
  height: 12.5px;
  display: flex;
  border: 2.5px solid transparent;
  cursor: pointer;
  margin: 3.5px;

  &:hover {
    background: #8028f5;
    border-color: #8028f5;
  }
`;

// const Square = styled.div`
//   position: absolute;
//   width: 100%;
//   height: 100%;
//   cursor: pointer;
//   border-radius: 5px;
//   background: radial-gradient(circle, ${(props) => props.color} 25%, transparent);
//   filter: brightness(110%);
// `;
//上面这样会报错：Over 200 classes were generated for component styled.div with the id of "sc-etPRWG".
// Consider using the attrs method, together with a style object for frequently changed styles.
// Example:
//   const Component = styled.div.attrs(props => ({
//     style: {
//       background: props.background,
//     },
//   }))`width: 100%;`
//
//   <Component />
//导致播放每一帧颜色变动多的动画时卡顿
//改成下面这样就好了

export const Square = styled.div.attrs(props => ({
  style: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    cursor: 'pointer',
    borderRadius: '0px',
    background: props.color,
    filter: 'brightness(110%)',
  },
}))``;
