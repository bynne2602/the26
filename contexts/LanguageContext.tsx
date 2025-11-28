import React, { createContext, useContext, useState, useEffect, ReactNode, isValidElement, Children } from 'react';
import { locales } from '../data/locales';

// --- Language Context ---

type Language = 'en' | 'vi';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
  t: typeof locales.en;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'vi' : 'en'));
  };

  const t = locales[language];

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

// --- Internal Router Implementation (Shim for react-router-dom) ---

const RouterContext = createContext<{ path: string; navigate: (p: string) => void }>({ path: '/', navigate: () => {} });
const RouteParamsContext = createContext<Record<string, string>>({});

export const HashRouter: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [path, setPath] = useState(window.location.hash.slice(1) || '/');

  useEffect(() => {
    const onHashChange = () => setPath(window.location.hash.slice(1) || '/');
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (p: string) => { window.location.hash = p; };

  return <RouterContext.Provider value={{ path, navigate }}>{children}</RouterContext.Provider>;
};

export const useLocation = () => {
  const { path } = useContext(RouterContext);
  return { pathname: path, search: '', hash: window.location.hash };
};

export const useNavigate = () => {
    const { navigate } = useContext(RouterContext);
    return (to: string) => navigate(to);
};

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
    to: string;
}

export const Link: React.FC<LinkProps> = ({ to, children, className, ...props }) => {
  return (
    <a href={`#${to}`} className={className} {...props}>
      {children}
    </a>
  );
};

export const Navigate: React.FC<{ to: string; replace?: boolean }> = ({ to }) => {
   const { navigate } = useContext(RouterContext);
   useEffect(() => { navigate(to); }, [to, navigate]);
   return null;
};

export const useParams = () => useContext(RouteParamsContext);

function matchPath(routePath: string, currentPath: string) {
    if (routePath === '*') return { matches: true, params: {} };
    const routeParts = routePath.split('/').filter(Boolean);
    const currentParts = currentPath.split('/').filter(Boolean);
    if (routeParts.length !== currentParts.length) return { matches: false, params: {} };
    
    const params: Record<string, string> = {};
    for (let i = 0; i < routeParts.length; i++) {
        const rPart = routeParts[i];
        const cPart = currentParts[i];
        if (rPart.startsWith(':')) {
            params[rPart.slice(1)] = cPart;
        } else if (rPart !== cPart) {
            return { matches: false, params: {} };
        }
    }
    return { matches: true, params };
}

export const Routes: React.FC<{ children: ReactNode; location?: any }> = ({ children, location }) => {
    const ctx = useContext(RouterContext);
    // Support location prop for Framer Motion AnimatePresence
    const path = location ? location.pathname : ctx.path;
    
    let selectedRoute: ReactNode = null;
    let selectedParams: Record<string, string> = {};

    Children.forEach(children, child => {
        if (selectedRoute) return;
        if (!isValidElement(child)) return;
        
        // @ts-ignore
        const { path: routePath, element } = child.props;
        const { matches, params } = matchPath(routePath || '', path);
        
        if (matches) {
            selectedRoute = element;
            selectedParams = params;
        }
    });

    return (
        <RouteParamsContext.Provider value={selectedParams}>
            {selectedRoute}
        </RouteParamsContext.Provider>
    );
};

export const Route: React.FC<{ path: string; element: ReactNode }> = ({ element }) => {
    return <>{element}</>;
};
