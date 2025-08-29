import React, { useEffect, useRef } from 'react';
import './ThreeDSlider/ThreeDSlider.css';

const SliderItem = ({position, imageUrl, initial, name, totalItems}) => {
  const itemRef = useRef(null);

  useEffect(() => {
    if (!initial){
      itemRef.current.style.transform = `
        rotateY(calc((${position} - 1) * (360deg / ${totalItems})))
        translateZ(450px)`;
    }
  }, [initial, position]);

  const touchStart = (e) =>{
    e.stopPropagation();
  }

  return (
      <div className={`item`} ref={itemRef} style={{'--position': position, transform: initial ? 'translateZ(0)' : ''}}>
          <img src={imageUrl} style={{border:'100px'}}/>
          <h1>{name}</h1>
          <button
              onTouchStart={touchStart}
          >играть
          </button>
      </div>
  );
};

export default SliderItem;