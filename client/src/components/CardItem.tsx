import React from 'react';
import Button from './Button';
import OptimizedImage from './OptimizedImage';
export interface CardItemProps {
  image: string;
  title: string;
  hasButton?: boolean;
  href: string;
  buttonChildren?: React.ReactNode;
}
const CardItem: React.FC<CardItemProps> = ({
  image,
  title,
  hasButton,
  href,
  buttonChildren,
}) => {
  return (
    <div className="block bg-white p-2 rounded-md">
      <div className="bg-[#e8e8e8] w-full max-h-[125px] aspect-[1/1] mb-2 overflow-hidden flex justify-center items-center rounded-md">
        <OptimizedImage
          src={image}
          sizes="(max-width: 600px) 400px, (max-width: 1200px) 800px, 1600px"
          className="object-cover w-full h-full object-center"
          alt="Image"
          loading="lazy"
        />
      </div>
      <div className="h-[64px] flex flex-col items-center justify-between">
        <p className="text-[15px] text-[291d4c] font-bold text-center">
          {title}
        </p>
        {hasButton && (
          <Button href={href} className="text-[#E9D097] p-1 text-center w-full">
            {buttonChildren}
          </Button>
        )}
      </div>
    </div>
  );
};

export default CardItem;
