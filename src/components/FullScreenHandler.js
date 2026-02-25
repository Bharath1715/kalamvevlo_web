import { useEffect } from 'react';

const FullScreenHandler = () => {
  useEffect(() => {
    const handleTouch = () => {
      if (!document.fullscreenElement) {
        window.scrollTo(0, 1);
      }
    };
    window.addEventListener('touchstart', handleTouch);
    return () => window.removeEventListener('touchstart', handleTouch);
  }, []);
  return null;
};
export default FullScreenHandler;
