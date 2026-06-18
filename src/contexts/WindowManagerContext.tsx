import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

interface WindowData {
  id: string;
  x: number;
  y: number;
  zIndex: number;
}

interface WindowManagerContextType {
  windows: Record<string, WindowData>;
  fullscreenId: string | null;
  viewportScale: number;
  updatePosition: (id: string, x: number, y: number) => void;
  bringToFront: (id: string) => void;
  getWindow: (id: string) => WindowData | undefined;
  requestFullscreen: (id: string) => void;
  exitFullscreen: () => void;
}

const WindowManagerContext = createContext<WindowManagerContextType | undefined>(undefined);

export const WindowManagerProvider = ({ children }: { children: ReactNode }) => {
  const [windows, setWindows] = useState<Record<string, WindowData>>(() => {
    try {
      if (typeof window === 'undefined' || !window.localStorage) return {};
      const saved = window.localStorage.getItem('window_positions');
      if (!saved) return {};
      const parsed = JSON.parse(saved);
      return typeof parsed === 'object' && parsed !== null ? parsed : {};
    } catch (err) {
      console.warn("Failed to reconstruct window spatial states, defaulting to zero-trust empty grid.", err);
      return {};
    }
  });
  const [fullscreenId, setFullscreenId] = useState<string | null>(null);
  const [viewportScale, setViewportScale] = useState(1);

  useEffect(() => {
    try {
        if (typeof window !== 'undefined' && window.localStorage) {
            window.localStorage.setItem('window_positions', JSON.stringify(windows));
        }
    } catch(e) {}
  }, [windows]);

  useEffect(() => {
    const calculateScale = () => {
      const scale = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
      setViewportScale(scale);
    };
    calculateScale();
    window.addEventListener('resize', calculateScale);
    return () => window.removeEventListener('resize', calculateScale);
  }, []);

  const bringToFront = (id: string) => {
    const maxZ = Math.max(...Object.values(windows).map(w => w.zIndex), 0);
    setWindows(prev => ({
      ...prev,
      [id]: { ...(prev[id] || { id, x: 0, y: 0 }), zIndex: maxZ + 1 }
    }));
  };

  const updatePosition = (id: string, x: number, y: number) => {
    setWindows(prev => ({
      ...prev,
      [id]: { ...(prev[id] || { id, zIndex: 0 }), x, y }
    }));
  };

  const requestFullscreen = (id: string) => setFullscreenId(id);
  const exitFullscreen = () => setFullscreenId(null);

  const getWindow = (id: string) => windows[id];

  return (
    <WindowManagerContext.Provider value={{ windows, fullscreenId, viewportScale, updatePosition, bringToFront, getWindow, requestFullscreen, exitFullscreen }}>
      {children}
    </WindowManagerContext.Provider>
  );
};

export const useWindowManager = () => {
  const context = useContext(WindowManagerContext);
  if (!context) {
    return {
      windows: {},
      fullscreenId: null,
      viewportScale: 1,
      updatePosition: () => {},
      bringToFront: () => {},
      getWindow: () => undefined,
      requestFullscreen: () => {},
      exitFullscreen: () => {},
    };
  }
  return context;
};
