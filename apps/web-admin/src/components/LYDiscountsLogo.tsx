import React from 'react';

interface LYDiscountsLogoProps {
  size?: 'small' | 'medium' | 'large';
  showText?: boolean;
  className?: string;
}

export const LYDiscountsLogo: React.FC<LYDiscountsLogoProps> = ({
  size = 'medium',
  showText = true,
  className = '',
}) => {
  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return {
          container: 'w-8 h-8',
          tag: 'w-6 h-7',
          percentage: 'text-xs',
          smile: 'w-3 h-1.5',
          hole: 'w-1 h-1',
          text: 'text-sm ml-2',
        };
      case 'large':
        return {
          container: 'w-20 h-20',
          tag: 'w-15 h-18',
          percentage: 'text-lg',
          smile: 'w-7 h-3.5',
          hole: 'w-2.5 h-2.5',
          text: 'text-2xl ml-4',
        };
      default: // medium
        return {
          container: 'w-12 h-12',
          tag: 'w-9 h-11',
          percentage: 'text-sm',
          smile: 'w-4.5 h-2',
          hole: 'w-1.5 h-1.5',
          text: 'text-lg ml-3',
        };
    }
  };

  const sizeStyles = getSizeStyles();

  const renderPriceTag = () => (
    <div className={`relative ${sizeStyles.tag}`}>
      {/* Blue gradient price tag background */}
      <div 
        className={`${sizeStyles.tag} bg-blue-600 rounded-lg relative`}
        style={{
          borderTopLeftRadius: '8px',
          borderTopRightRadius: '8px',
          borderBottomLeftRadius: '12px',
          borderBottomRightRadius: '12px',
        }}
      >
        {/* White hole at the top */}
        <div 
          className={`${sizeStyles.hole} bg-white rounded-full absolute top-1 left-1/2 transform -translate-x-1/2`}
        />
        
        {/* Orange-red percentage symbol (eyes) */}
        <div className="absolute top-2 left-1">
          <span className={`${sizeStyles.percentage} text-red-500 font-bold`}>%</span>
        </div>
        
        {/* Yellow smiling mouth */}
        <div 
          className={`${sizeStyles.smile} bg-yellow-400 rounded-full absolute bottom-2 left-1/2 transform -translate-x-1/2`}
          style={{ transform: 'translateX(-50%) scaleY(0.5)' }}
        />
      </div>
    </div>
  );

  const renderText = () => {
    if (!showText) return null;
    
    return (
      <div className="ml-3">
        <div className={`${sizeStyles.text} text-blue-600 font-bold leading-tight`}>LY</div>
        <div className={`${sizeStyles.text} text-blue-600 font-normal leading-tight`} style={{ fontSize: '0.7em' }}>Discounts</div>
      </div>
    );
  };

  return (
    <div className={`flex items-center ${sizeStyles.container} ${className}`}>
      {renderPriceTag()}
      {renderText()}
    </div>
  );
};
