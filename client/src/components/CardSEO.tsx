import React from 'react';
export interface CardSEOProps {
  icon: string;
  title: string;
  content: string;
}
const CardSEO: React.FC<CardSEOProps> = ({ icon, title, content }) => {
  return (
    <div className="bg-white rounded-lg p-6">
      <div className="flex flex-col gap-6">
        <div className="w-12 h-12 rounded-md grid place-items-center bg-[#595EBD]">
          <img 
          src={icon} alt="Icon SEO" className="w-7 object-cover" loading='lazy' 
          />
        </div>
        <h4 className="text-[18px] mb-auto md:text-[24px] text-[#595EBD]">
          {title}
        </h4>
        <i className="text-[15px] font-normal">{content}</i>
      </div>
    </div>
  );
};

export default CardSEO;
