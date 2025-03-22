import React from 'react';
interface BannerTitleProps {
  mainTitle: string;
  subtitle: string;
  description: string;
  additionalText: string;
}
const BannerTitle: React.FC<BannerTitleProps> = ({
  mainTitle,
  subtitle,
  description,
  additionalText,
}) => {
  return (
    <div className="text-center mb-8 flex flex-col gap-3 justify-center items-center">
      <h1 className="text-4xl md:text-6xl font-bold text-[#291D4C] mb-2 drop-shadow-md">
        {mainTitle}
      </h1>
      <h2 className="text-2xl md:text-5xl max-w-[972px] font-bold text-[#291D4C] mb-3">
        {subtitle}
      </h2>
      <p className="text-[#291D4C] text-[24px] font-medium mb-1">
        {description}
      </p>
      <p className="text-[#291D4C] text-[24px] font-medium">{additionalText}</p>
    </div>
  );
};
export default BannerTitle;
