import React, { useRef, useEffect } from 'react';
import yuiImg from '../assets/yui.png';
import './Avatar2D.css';

const Avatar2D = ({ speaking }) => {
  const mouthRef = useRef();
  useEffect(() => {
    if (mouthRef.current) {
      if (speaking) {
        mouthRef.current.classList.add('yui-mouth-talking');
      } else {
        mouthRef.current.classList.remove('yui-mouth-talking');
      }
    }
  }, [speaking]);

  return (
    <div className={`yui-avatar2d-container${speaking ? ' yui-avatar2d-speaking' : ''}`}>
      <img src={yuiImg} alt="Yui" className="yui-avatar2d-img" />
      {/* Simple animated mouth overlay (optional, can be improved) */}
      <div ref={mouthRef} className="yui-mouth" />
      {/* Fantasy sparkles/particles overlay */}
      <svg className="yui-avatar2d-particles" width="300" height="400">
        <circle cx="40" cy="60" r="3" fill="#baffd6" opacity="0.7">
          <animate attributeName="cy" values="60;80;60" dur="2.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="260" cy="120" r="2.5" fill="#aaffcc" opacity="0.6">
          <animate attributeName="cy" values="120;140;120" dur="2.2s" repeatCount="indefinite" />
        </circle>
        <circle cx="150" cy="40" r="2.2" fill="#88e0ff" opacity="0.7">
          <animate attributeName="cy" values="40;60;40" dur="2.8s" repeatCount="indefinite" />
        </circle>
        <circle cx="80" cy="320" r="2.8" fill="#e0fff7" opacity="0.5">
          <animate attributeName="cy" values="320;340;320" dur="2.6s" repeatCount="indefinite" />
        </circle>
        <circle cx="220" cy="360" r="2.2" fill="#baffd6" opacity="0.6">
          <animate attributeName="cy" values="360;380;360" dur="2.4s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  );
};

export default Avatar2D;
