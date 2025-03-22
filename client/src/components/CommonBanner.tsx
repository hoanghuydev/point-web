import { ROUTES } from "@/utils/constant";
import { CardItemProps } from "./CardItem";
import Banner from "./Banner/Banner";

// Import list image instead of import one by one
const bannerImages: string[] = [];
// Using import.meta.glob
const imageModules = import.meta.glob('/src/assets/page2/*.webp', { eager: true });
Object.values(imageModules).forEach((module: any) => {
  bannerImages.push(module.default);
});

// Sort the number from the path
bannerImages.sort((a, b) => {
  const aNum = parseInt(a.match(/\/(\d+)\.webp/)?.[1] || '0');
  const bNum = parseInt(b.match(/\/(\d+)\.webp/)?.[1] || '0');
  return aNum - bNum;
});
bannerImages.unshift('');

const cardItems: CardItemProps[] = [
  {
    image: bannerImages[1],
    title: 'NV Facebook',
    href: ROUTES.JOBS,
    hasButton: true,
    buttonChildren: 'FREE!!',
  },
  {
    href: ROUTES.JOBS,
    image: bannerImages[2],
    title: 'NV Đăng Bài',
    hasButton: true,
    buttonChildren: 'FREE!!',
  },
  {
    href: ROUTES.JOBS,
    image: bannerImages[3],
    title: 'NV Xem Video',
    hasButton: true,
    buttonChildren: 'FREE!!',
  },
  {
    href: ROUTES.JOBS,
    image: bannerImages[4],
    title: 'NV Tải Game',
    hasButton: true,
    buttonChildren: 'FREE!!',
  },
  {
    href: ROUTES.JOBS,
    image: bannerImages[5],
    title: 'NV Chơi Game',
    hasButton: true,
    buttonChildren: 'FREE!!',
  },
  {
    href: ROUTES.JOBS,
    image: bannerImages[6],
    title: 'Game FREE!!!',
  },
  {
    href: ROUTES.JOBS,
    image: bannerImages[7],
    title: 'NV Tải App',
    hasButton: true,
    buttonChildren: 'FREE!!',
  },
  {
    href: ROUTES.JOBS,
    image: bannerImages[8],
    title: 'NV Review App',
    hasButton: true,
    buttonChildren: 'FREE!!',
  },
  {
    href: ROUTES.JOBS,
    image: bannerImages[9],
    title: 'NV Review Game',
    hasButton: true,
    buttonChildren: 'FREE!!',
  },
  {
    href: ROUTES.JOBS,
    image: bannerImages[10],
    title: 'App FREE!!!',
  },
  {
    href: ROUTES.JOBS,
    image: bannerImages[11],
    title: 'Chơi Game Sử Dụng App',
  },
  {
    href: ROUTES.JOBS,
    image: bannerImages[12],
    title: 'Miễn Phí 100%',
  },
];
interface CommonBannerProps {
    mainTitle: string;
    subtitle: string;
    description: string;
    additionalText: string;
}
const CommonBanner: React.FC<CommonBannerProps> = ({mainTitle, subtitle,description,additionalText}) => {
  return (
    <Banner
        cardItems={cardItems}
        mainTitle={mainTitle}
        subtitle={subtitle}
        description={description}
        additionalText={additionalText}
      />
  );
};
export default CommonBanner;