import {faBrush, faKeyboard, faPalette,} from '@fortawesome/free-solid-svg-icons';
import {RGBSettings} from "./components/panes/rgb";
import {KeyRemap} from "@/src/804/components/panes/key-remap";
import {Library} from "@/src/804/components/panes/library";
import {Firmware} from "@/src/804/components/panes/firmware";

export default [
  // {
  //   key: 'default',
  //   component: ChooseDevice,
  //   icon: faKeyboard,
  //   title: 'Configure',
  //   path: '/',
  // },
  {
    key: 'default',
    component: KeyRemap,
    icon: faBrush,
    title: 'Key',
    path: '/',
  },
  {
    key: 'RGB',
    component: RGBSettings,
    icon: faPalette,
    title: 'RGB',
    path: '/rgb',
  },
  {
    key: 'Library',
    component: Library,
    icon: faPalette,
    title: 'Library',
    path: '/Library',
  },
  {
    key: 'Firmware',
    component: Firmware,
    icon: faPalette,
    title: 'Firmware',
    path: '/Firmware',
  },
  // {
  //   key: 'app',
  //   component: App,
  //   icon: faGear,
  //   title: 'app',
  //   path: '/app',
  // },
];
