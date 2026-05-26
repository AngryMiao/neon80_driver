import React, {useEffect} from 'react';
import styled from 'styled-components';
import {Link, useLocation} from 'wouter';
import PANES from '../../routes-config';
import logoAm from "@/src/804/assets/logo-am.png";
import homeNormal from "@/src/804/assets/home_normal.png";
import homeSelected from "@/src/804/assets/home_selected.png";
import keySelected from "@/src/804/assets/key_selected.png";
import keyNormal from "@/src/804/assets/key_normal.png";
import rgbNormal from "@/src/804/assets/rgb_normal.png";
import rgbSelected from "@/src/804/assets/rgb_selected.png";
import settingsNormal from "@/src/804/assets/settings_normal.png";
import languageSwitch from "@/src/804/assets/language_switch.png";
import libraryNormal from "@/src/804/assets/icon_menu_library_normal.png";
import librarySelected from "@/src/804/assets/icon_menu_library_selected.png";
import firmwareNormal from "@/src/804/assets/firmware_normal.png";
import firmwareSelected from "@/src/804/assets/firmware_selected.png";
import {Column, Row} from "@/src/804/components/widget/containers";
import {useAppSelector} from "@/src/804/store/hooks";
import {getSelectedConnectedDevice} from "@/src/804/store/devicesSlice";
import {library} from "@fortawesome/fontawesome-svg-core";
import {useTranslation} from "react-i18next";

const MenuContainer = styled.div`
  width: 80px;
  height: 100vh;
  background: var(--secondary-color);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
`;

export const Menu = () => {

  const [location, setLocation] = useLocation();
  // useEffect(() => {
  //   console.log('组件已渲染完成');
  //   setLocation("/rgb");
  //   // 组件已渲染完成
  // }, []);
  const selectedConnectedDevice = useAppSelector(getSelectedConnectedDevice);

  const { t, i18n } = useTranslation();
  const changeLanguage = () => {
    let lng: string = 'en';
    if(localStorage.getItem('userLanguage')==='en'){
      lng='zh';
    }
    i18n.changeLanguage(lng);
    localStorage.setItem('userLanguage', lng);
  };
  return (
    <React.Fragment>
      <MenuContainer>
        <Column>
          <div className="drag-region" style={{
            display: "flex",
            width: '100%',
            height:'20px',
            backgroundColor: '#161616',
          }}/>
          <img className="drag-region" src={logoAm.src} width={'40px'} draggable="false"/>
          <div className="drag-region" style={{
            display: "flex",
            width: '100%',
            height:'30px',
            backgroundColor: '#161616',
          }}/>
          {selectedConnectedDevice && typeof selectedConnectedDevice !== 'string' && <Link key={PANES[0].key} to={PANES[0].path}>
            <Row
              style={{marginRight: PANES[0].path === location ? '12px' : '0px', cursor: "pointer"}}>
              {PANES[0].path === location && <div
                style={{
                  width: "3px",
                  height: "12px",
                  backgroundColor: "#fff",
                  borderRadius: "10px",
                }}
              />}
              <img src={PANES[0].path === location ? keySelected.src : keyNormal.src} width={'35px'}
                   style={{marginLeft: PANES[0].path === location ? '8px' : '0px'}} draggable="false"/>
            </Row>
          </Link>}
          <div className="drag-region" style={{
            display: "flex",
            width: '100%',
            height:'28px',
            backgroundColor: '#161616',
          }}/>
          {selectedConnectedDevice && typeof selectedConnectedDevice !== 'string' && <Link key={PANES[1].key} to={PANES[1].path}>
            <Row
              style={{marginRight: PANES[1].path === location ? '12px' : '0px', cursor: "pointer"}}>
              {PANES[1].path === location && <div
                style={{
                  width: "3px",
                  height: "12px",
                  backgroundColor: "#fff",
                  borderRadius: "10px",
                }}
              />}
              <img src={PANES[1].path === location ? rgbSelected.src : rgbNormal.src} width={'35px'}
                   style={{marginLeft: PANES[1].path === location ? '8px' : '0px'}} draggable="false"/>
            </Row>
          </Link>}
          <div className="drag-region" style={{
            display: "flex",
            width: '100%',
            height:'28px',
            backgroundColor: '#161616',
          }}/>
          {selectedConnectedDevice && typeof selectedConnectedDevice !== 'string' && <Link key={PANES[2].key} to={PANES[2].path}>
            <Row
              style={{marginRight: PANES[2].path === location ? '12px' : '0px', cursor: "pointer"}}>
              {PANES[2].path === location && <div
                style={{
                  width: "3px",
                  height: "12px",
                  backgroundColor: "#fff",
                  borderRadius: "10px",
                }}
              />}
              <img src={PANES[2].path === location ? librarySelected.src : libraryNormal.src} width={'35px'}
                   style={{marginLeft: PANES[2].path === location ? '8px' : '0px'}} draggable="false"/>
            </Row>
          </Link>}
          <div className="drag-region" style={{
            display: "flex",
            width: '100%',
            height:'28px',
            backgroundColor: '#161616',
          }}/>
          {selectedConnectedDevice && typeof selectedConnectedDevice !== 'string' && <Link key={PANES[3].key} to={PANES[3].path}>
            <Row
              style={{marginRight: PANES[3].path === location ? '12px' : '0px', cursor: "pointer"}}>
              {PANES[3].path === location && <div
                style={{
                  width: "3px",
                  height: "12px",
                  backgroundColor: "#fff",
                  borderRadius: "10px",
                }}
              />}
              <img src={PANES[3].path === location ? firmwareSelected.src : firmwareNormal.src} width={'35px'}
                   style={{marginLeft: PANES[3].path === location ? '8px' : '0px'}} draggable="false"/>
            </Row>
          </Link>}

        </Column>
        <div className="drag-region" style={{
          display: "flex",
          flex:1,
          width: '100%',
          backgroundColor: '#161616',
        }}/>
        <img src={languageSwitch.src} width={'24px'}
             style={{marginTop: '0px', marginBottom: '0px', cursor: "pointer"}} onClick={changeLanguage}/>
        <div className="drag-region" style={{
          display: "flex",
          width: '100%',
          height:'15px',
          backgroundColor: '#161616',
        }}/>
        <Column>
          <Link key={PANES[0].key} to={PANES[0].path}>
            <Row
              style={{marginRight: PANES[0].path === location ? '11px' : '0px', cursor: "pointer"}}>
              {PANES[0].path === location && <div
                style={{
                  width: "3px",
                  height: "12px",
                  backgroundColor: "#fff",
                  borderRadius: "10px",
                }}
              />}
              <img src={PANES[0].path === location ? homeSelected.src : homeNormal.src} width={'24px'}
                   style={{marginLeft: PANES[0].path === location ? '8px' : '0px'}} draggable="false"/>
            </Row>
          </Link>
        </Column>
        <div className="drag-region" style={{
          display: "flex",
          width: '100%',
          height:'28px',
          backgroundColor: '#161616',
        }}/>
      </MenuContainer>
    </React.Fragment>
  );
};
