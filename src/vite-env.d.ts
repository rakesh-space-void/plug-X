/// <reference types="vite/client" />

declare module 'react' {
  export const useState: <T>(initial: T | (() => T)) => [T, (val: T | ((prev: T) => T)) => void];
  export const useEffect: (effect: () => void | (() => void), deps?: any[]) => void;
  export const useContext: <T>(context: any) => T;
  export const createContext: <T>(defaultValue: T) => any;
  export const useMemo: <T>(factory: () => T, deps?: any[]) => T;
  export const useCallback: <T extends (...args: any[]) => any>(callback: T, deps?: any[]) => T;
  export const useRef: <T>(initialValue: T) => { current: T };
  export type ReactNode = any;
  export type FC<P = {}> = any;
  export type FormEvent<T = any> = any;
  export type ChangeEvent<T = any> = any;
  export type MouseEvent<T = any> = any;
  const React: any;
  export default React;
}

declare namespace React {
  export type ReactNode = any;
  export type FormEvent<T = any> = any;
  export type ChangeEvent<T = any> = any;
  export type MouseEvent<T = any> = any;
}

declare module 'react-dom/client' {
  export const createRoot: any;
}

declare module 'react-router-dom' {
  export const BrowserRouter: any;
  export const Routes: any;
  export const Route: any;
  export const Link: any;
  export const Navigate: any;
  export const useNavigate: any;
  export const useParams: any;
  export const Outlet: any;
}

declare module 'lucide-react' {
  export const Zap: any;
  export const MapPin: any;
  export const ShieldCheck: any;
  export const Coins: any;
  export const UserCircle: any;
  export const LogOut: any;
  export const Navigation: any;
  export const Star: any;
  export const Battery: any;
  export const Filter: any;
  export const Plus: any;
  export const BatteryCharging: any;
  export const ChartBar: any;
  export const Power: any;
  export const Activity: any;
  export const Calendar: any;
  export const Clock: any;
  export const CreditCard: any;
  export const Lock: any;
  export const CheckCircle2: any;
}

declare module '@react-google-maps/api' {
  export const GoogleMap: any;
  export const useJsApiLoader: any;
  export const Marker: any;
  export const InfoWindow: any;
}

declare global {
  namespace JSX {
    interface Element extends any {}
    interface IntrinsicElements {
      [elemName: string]: any;
    }
  }
}

interface ImportMetaEnv {
  [key: string]: any;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
