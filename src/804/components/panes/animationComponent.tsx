import React, {useEffect, useState} from 'react';
import axialBg from "@/src/804/assets/axial_bg.png";
import {axialDefinitionsData} from "@/src/804/axialDefinitionsData";
import {Square, SquareWrapper} from "@/src/804/components/widget/containers";
import {MyButton} from "@/src/804/components/widget/button";
import {useTranslation} from "react-i18next";

interface AnimationProps {
  data: {
    speed: number;
    brightness: number;
    description: string;
    frames: string[][];
    frames_axial: string[][];
  };
}

const RGBAnimation: React.FC<AnimationProps> = ({data}) => {
  const {speed, frames, frames_axial, description} = data;
  const [currentFrameIndex, setCurrentFrameIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFrameIndex((prevIndex) => (prevIndex + 1) % frames.length);
      // console.log('ffffffffff' + speed);
    }, speed);

    return () => clearInterval(interval);
  }, [frames.length, speed]);

  const numRows = 5;
  const numCols = 46;
  const virtualData: string[][] = [];
  for (let i = 0; i < numRows; i++) {
    const row: string[] = [];
    for (let j = 0; j < numCols; j++) {
      row.push('000000');
    }
    virtualData.push(row);
  }

  const virtualData2: string[] = [];
  const num = 89;
  for (let i = 0; i < num; i++) {
    virtualData2.push('000000'); // Use a default color or any other value for placeholders
  }

  const handleDownloadData = () => {
    const jsonData = JSON.stringify(data);
    const blob = new Blob([jsonData], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'AM-80-4.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  const { t, i18n } = useTranslation();

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      marginTop: '5px',
    }}>
      <div style={{color: "#ffffff", fontSize: '11px', marginLeft: '8px', alignSelf: 'start',}}>
        {description}
      </div>
      <div className="axial" style={{display: "inline-block"}}>
        <div style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          // width: "668px",
          // height: "334px",
          width: "100vh",
          height: "50vh",
          backgroundImage: `url(${axialBg})`,
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          position: 'relative',
        }}>
          <div className="matrix" style={{
            display: "inline-block",
            // backgroundColor: '#1a1b1b',
            // backgroundColor: '#2c2c2c',
            padding: '0.6vh',
            // borderRadius: '8px',
            // marginLeft: '1.05vh',
            marginTop: '1.5vh',
            marginRight: '0.3vh'
          }}>
            {virtualData.map((row, rowIndex) => (
              <div className="row" key={rowIndex} style={{display: "flex", pointerEvents: "none"}}>
                {row.map((col, colIndex) => (
                  <div className="col" key={colIndex} style={{display: "flex"}}>
                    <SquareWrapper>
                      <Square
                        color={`#${frames[currentFrameIndex][rowIndex * numCols + colIndex]}`}/>
                    </SquareWrapper>
                  </div>
                ))}
              </div>
            ))}
          </div>
          {virtualData2.map((row, index) => (
            <div key={index} style={{
              width: parseFloat(axialDefinitionsData[index]['width'].slice(0, -2)) * 0.62 * 0.15 + 'vh',
              height: parseFloat(axialDefinitionsData[index]['height'].slice(0, -2)) * 0.62 * 0.15 + 'vh',
              border: '0.3vh solid transparent',
              position: 'absolute',
              top: parseFloat(axialDefinitionsData[index]['top'].slice(0, -2)) * 0.62 * 0.15 + 66 * 0.15 + 'vh',
              left: parseFloat(axialDefinitionsData[index]['left'].slice(0, -2)) * 0.62 * 0.15 + 'vh',
            }}>
              <div style={{
                width: parseFloat(axialDefinitionsData[index]['width2'].slice(0, -2)) * 0.62 * 0.15 + 'vh',
                height: parseFloat(axialDefinitionsData[index]['height2'].slice(0, -2)) * 0.62 * 0.15 + 'vh',
                position: 'absolute',
                top: parseFloat(axialDefinitionsData[index]['top2'].slice(0, -2)) * 0.62 * 0.15 + 'vh',
                left: parseFloat(axialDefinitionsData[index]['left2'].slice(0, -2)) * 0.62 * 0.15 + 'vh',
                backgroundColor: '#' + frames_axial[currentFrameIndex][index],
                borderRadius: '1000px',
                boxShadow: '#' + frames_axial[currentFrameIndex][index] + ' 0px 0px 2.85vh 1.5vh',
              }}/>
            </div>
          ))}
        </div>
      </div>
      <MyButton onClick={handleDownloadData}
                style={{width: '60px', height: '20px', alignSelf: 'end', marginTop: '5px', marginRight: '10px'}}>
        <div style={{color: "#fff", fontSize: '10px'}}>
          {t('download')}
        </div>
      </MyButton>
    </div>
  );
};

export default RGBAnimation;
