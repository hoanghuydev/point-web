import React from 'react';
import starIcon from '@/assets/star.webp';

export interface TestimonialProps {
  content: string;
  author: string;
  date: string;
}

const Testimonial: React.FC<TestimonialProps> = ({ content, author, date }) => {
  return (
    <div className="bg-white rounded-lg p-6 shadow-sm flex flex-col h-full">
      <div className="flex mb-2">
        {[1, 2, 3, 4, 5].map((_, index) => (
          <img
            key={index}
            src={starIcon}
            alt="star"
            width={19}
            height={19}
            className="w-[19px] h-[19px] mr-1"
            loading='lazy'
          />
        ))}
      </div>
      <p className="text-sm mb-auto italic">{content}</p>
      <hr className="opacity-10 my-4" />
      <div className="flex justify-between items-center mt-4">
        <span className="text-xs text-gray-500">{author}</span>
        <span className="text-xs font-bold text-gray-500">{date}</span>
      </div>
    </div>
  );
};
export default Testimonial;
