import React from 'react';
import CardItem, { CardItemProps } from '../CardItem';
import BannerTitle from './components/BannerTitle';
interface BannerProps {
  cardItems: CardItemProps[];
  mainTitle: string;
  subtitle: string;
  description: string;
  additionalText: string;
}
const Banner: React.FC<BannerProps> = ({
  cardItems,
  mainTitle,
  subtitle,
  description,
  additionalText,
}) => {
  return (
    <div className="bg-[#F0F2FE] px-4 py-8 md:py-12 rounded-lg">
      <div className="container mx-auto">
        <BannerTitle
          mainTitle={mainTitle}
          subtitle={subtitle}
          description={description}
          additionalText={additionalText}
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {cardItems.map((data, index) => (
            <CardItem
              key={index}
              image={data.image}
              title={data.title}
              href={data.href}
              buttonChildren={data.buttonChildren}
              hasButton={data.hasButton}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Banner;
