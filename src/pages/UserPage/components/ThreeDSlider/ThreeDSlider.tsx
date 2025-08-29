import React, {useState, useRef, useEffect} from 'react';
import SliderItem from '../SliderItem.tsx';
import './ThreeDSlider.css';

const ThreeDSlider = () => {
  const [isDragging, setIsDragging] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [initialAnimation, setInitialAnimation] = useState(true);
  const [startX, setStartX] = useState(0);
  const [startY, setStartY] = useState(0);
  const [currentX, setCurrentX] = useState(-16);
  const [currentY, setCurrentY] = useState(0);
  const [activeServices, setActiveServices] = useState(JSON.parse(localStorage.getItem('services')) || []);

  const sliderRef = useRef(null);
  const bannerRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setInitialAnimation(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (autoRotate && sliderRef.current) {
      sliderRef.current.style.animation = 'autoRun 30s linear infinite';
    } else if (sliderRef.current) {
      sliderRef.current.style.animation = 'none';
    }
  }, [autoRotate]);

  useEffect(() => {
    const handleStorageChange = () => {
      const services = JSON.parse(localStorage.getItem('services')) || [];
      setActiveServices(services);
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const touchStart = (e) => {
    if (e.target.closest('button')) {
      return;
    }
    e.preventDefault();
    setIsDragging(true);
    setStartX(e.touches[0].clientX);
    setStartY(e.touches[0].clientY);
    if (sliderRef.current) {
      sliderRef.current.style.animation = 'none';
    }
    setAutoRotate(false);
  }

  const touchMove = (e) => {
    e.preventDefault();
    if (!isDragging || !sliderRef.current) return;

    const dx = e.touches[0].clientX - startX;
    const dy = e.touches[0].clientY - startY;

    setCurrentX(prev => prev + dx * 0.2);
    setCurrentY(prev => Math.max(-60, Math.min(30, prev + dy * 0.1)));

    sliderRef.current.style.transform = `
      perspective(1000px)
      rotateX(${currentY}deg)
      rotateY(${currentX}deg)
    `;

    setStartX(e.touches[0].clientX);
    setStartY(e.touches[0].clientY);
  }

  const touchEnd = (e) => {
    e.preventDefault();
    setIsDragging(false);
    setAutoRotate(true);
    if (bannerRef.current) {
      bannerRef.current.style.cursor = 'grab';
    }
  }

  useEffect(() => {
    const banner = bannerRef.current;
    if (!banner) return;

    banner.addEventListener('touchstart', touchStart, { passive: false });
    banner.addEventListener('touchmove', touchMove, { passive: false });
    banner.addEventListener('touchend', touchEnd, { passive: false });

    return () => {
      banner.removeEventListener('touchstart', touchStart);
      banner.removeEventListener('touchmove', touchMove);
      banner.removeEventListener('touchend', touchEnd);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isDragging, autoRotate, currentX, currentY]);

  return (
      <div className='banner' onTouchStart={touchStart} ref={bannerRef}>
        <div className={`slider ${initialAnimation ? 'initial' : ''}`} ref={sliderRef}>
          {activeServices.map((person, index) => (
              <SliderItem
                  key={index}
                  imageUrl={person.image}
                  position={index}
                  totalItems={activeServices.length}
                  initial={initialAnimation}
                  name={person.name}
              />
          ))}
        </div>
      </div>
  );
};

export default ThreeDSlider;