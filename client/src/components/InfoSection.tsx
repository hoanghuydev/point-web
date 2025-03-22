import React from 'react';
import Button from './Button';
import { FaArrowRight } from 'react-icons/fa6';
import clsx from 'clsx';
import OptimizedImage from './OptimizedImage';
interface InfoSectionProps {
  title: string;
  content: React.ReactNode;
  buttonText?: string;
  buttonHref?: string;
  showButton?: boolean;
  linkTag? : boolean;
  image: string;
  className?: string;
  reverse?: boolean;
}
const InfoSection: React.FC<InfoSectionProps> = ({
  title,
  content,
  buttonText,
  buttonHref,
  showButton,
  image,
  className,
  linkTag,
  reverse = false,
}) => {
  return (
    <div className={clsx('grid place-items-center', className)}>
      <div
        className={clsx(
          'flex w-full container items-center flex-col md:flex-row gap-10 p-6 ',
          reverse && 'md:flex-row-reverse'
        )}
      >
        <div className=" flex-1  bg-transparent">
          <div className="max-w-[451px] aspect-[451/442] m-auto overflow-hidden">
            <OptimizedImage
              src={image}
              sizes="(max-width: 600px) 400px, (max-width: 1200px) 800px, 1600px"
              alt="Image"
              className="object-center  object-cover w-full h-full"
              loading='lazy'
            />
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-4">
          <h2 className="text-[35px] font-bold text-gray-800 text-[#291D4C]">
            {title}
          </h2>
          <div className="text-[18px] text-[#291D4C]">{content}</div>

          {showButton && (
            <div className="mt-2">
              <Button
                secondary
                className="p-2 ps-3 items-center justify-center lg:flex hidden"
                icon={
                  <div className="bg-[#291d4c] text-white rounded-md w-8 h-8 grid place-items-center">
                    <FaArrowRight />
                  </div>
                }
                href={buttonHref}
                linkTag={linkTag}
              >
                {buttonText}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InfoSection;
