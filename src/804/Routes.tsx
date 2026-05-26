import {Menu} from './components/menus/menu';
import {Route, Router} from 'wouter';
import PANES from './routes-config';
import {Home} from './Home';
import {useMemo, useEffect} from 'react';
import './App.css'
import {useAppSelector} from "@/src/804/store/hooks";
import {getConnectedDevices} from "@/src/804/store/devicesSlice";
import { useLocationProperty, navigate } from "wouter/use-location";


const hashLocation = () => window.location.hash.replace(/^#/, "") || "/";

const hashNavigate = (to: string, ...args: any[]) => navigate("#" + to);

type HashLocationHook = () => [string, (path: string, ...args: any[]) => any];

const useHashLocation: HashLocationHook = () => {
  const location = useLocationProperty(hashLocation);
  return [location, hashNavigate];
};

export default () => {
  const hasConnectedDevice = Object.keys(useAppSelector(getConnectedDevices)).length>0;
  const RouteComponents = useMemo(
    () =>
      PANES.map((pane) => {
        return (
          <Route component={pane.component} key={pane.key} path={pane.path} />
        );
      }),
    [],
  );

  useEffect(() => {
    // 组件挂载时添加 class
    document.documentElement.classList.add("neon80");

    // 返回一个清理函数，在组件卸载时执行
    return () => {
      document.documentElement.classList.remove("neon80");
    };
  }, []);


  return (
    <Router hook={useHashLocation}>
      {hasConnectedDevice && <Menu />}
      <Home hasConnectedDevice={hasConnectedDevice}>{RouteComponents}</Home>
    </Router>
  );
};
