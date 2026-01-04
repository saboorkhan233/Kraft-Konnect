import React from 'react';
  
  const Animations = () =>  {
	return (
	  <div>
	  </div>
	);
  }
  
  export default Animations;
  
export const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: "easeOut" }
    }
};

export const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

export const scaleHover = {
    scale: 1.05,
    transition: { duration: 0.2 }
};
