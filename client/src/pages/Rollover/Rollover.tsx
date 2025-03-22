import { CardItemProps } from '@/components/CardItem';
import Banner from '@/components/Banner/Banner';
import InfoSection from '@/components/InfoSection';
import Solutions from './components/Solutions';
import { ROUTES } from '@/utils/constant';

// Import list image instead of import one by one
const bannerImages: string[] = [];
// Using import.meta.glob
const imageModules = import.meta.glob('/src/assets/page1/*.webp', { eager: true });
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
    title: 'Rút tiền mặt',
    href: ROUTES.REGISTER,
    hasButton: true,
    buttonChildren: 'Phí 1.5%',
  },
  {
    href: ROUTES.REGISTER,
    image: bannerImages[2],
    title: 'Đáo Hạn',
    hasButton: true,
    buttonChildren: 'Phí 1.5%',
  },
  {
    href: ROUTES.REGISTER,
    image: bannerImages[3],
    title: 'Đăng ký đại lý',
    hasButton: true,
    buttonChildren: 'Đăng ký',
  },
  {
    href: ROUTES.CALL_NOW,
    image: bannerImages[4],
    title: 'Gọi Ngay',
    hasButton: true,
    buttonChildren: 'CALL',
  },
  {
    image: bannerImages[5],
    title: 'Làm thẻ tín dụng',
    href: ROUTES.REGISTER,
    hasButton: true,
    buttonChildren: 'Đăng ký',
  },
  {
    image: bannerImages[6],
    title: 'Giải chấp khoản vay',
    href: ROUTES.REGISTER,
  },
  {
    image: bannerImages[7],
    title: 'Vay tín chấp',
    href: ROUTES.REGISTER,
    hasButton: true,
    buttonChildren: 'Đăng ký',
  },
  {
    image: bannerImages[8],
    title: 'Vay thế chấp',
    href: ROUTES.REGISTER,
    hasButton: true,
    buttonChildren: 'Đăng ký',
  },
  {
    image: bannerImages[9],
    title: 'Thấu Chi',
    href: ROUTES.REGISTER,
    hasButton: true,
    buttonChildren: 'Đăng ký',
  },
  {
    image: bannerImages[10],
    title: 'Đáo hạn tận nơi',
    href: ROUTES.REGISTER,
  },
  {
    image: bannerImages[11],
    title: 'Rút tiền tận nơi',
    href: ROUTES.REGISTER,
  },
  {
    image: bannerImages[12],
    href: ROUTES.REGISTER,
    title: 'Đáo hạn khoản vay',
  },
];
const Rollover = () => {
  return (
    <div>
      <Banner
        cardItems={cardItems}
        mainTitle="Dịch vụ đáo rút tín dụng tại TP HCM"
        subtitle="Nhanh Chóng - Bảo Mật - Uy Tín - Lịch Sự - Chu Đáo - Phí 1,5%"
        description="Hỗ trợ rút tiền , đáo hạn tận nơi"
        additionalText="Hoạt động trên toàn bộ khu vực TP HCM "
      />
      <InfoSection
        title="Hướng dẫn thông tin chi tiết về dịch vụ đáo / rút tại TP HCM"
        content={
          <div className="font-bold flex flex-col gap-2">
            <p>
              Với nhiều năm kinh nghiệm trong nghề cùng hệ thống đại lý /đối tác
              rộng khắp các khu vực của thành phố .
            </p>
            <p>
              Đảm bảo dịch vụ nhanh nhẹn , uy tín , bảo mật thông tin khách hàng
              , hạn chế tối đa các sự cố có thể xảy ra , .....
            </p>
            <p>
              Hỗ trợ mở thêm thẻ tín dụng, nâng hạn mức thẻ, tuyển dụng đại lý
              rút đáo...
            </p>
          </div>
        }
        image={bannerImages[13]}
        className="pb-20 bg-[#F0F2FE]"
        reverse
      />
      <InfoSection
        title="Phí 1.5%"
        content={
          <div className="font-bold flex flex-col gap-2">
            <p className="text-[18px]">
              Hỗ trợ rút đáo tận nơi, nhiệt tình, nhanh chóng, bảo mật tuyệt
              đối.
            </p>
            <p>Chúng tôi có những ưu điểm nào?</p>
            <ul className="list-disc ms-5">
              <li>Phục vụ nhanh chóng, tận nơi, 24/7</li>
              <li>Cam kết uy tín</li>
              <li>
                Đảm bảo cho khách hàng có lịch sử tín dụng tốt, sẵn sàng hỗ trợ
                khách hàng giải trình giao dịch, giúp khách hàng hưởng lợi từ
                các chương trình ưu đãi của ngân hàng, đảm bảo ko bị khoá thẻ
                khi rút tiền - đáo hạn.
              </li>
              <li>
                Đến với chúng tôi, khách hàng được hưởng phí rẻ nhất - phục vụ
                nhanh chóng nhất - an toàn, uy tín nhất - hưởng lợi nhiều nhất
                từ các chương trình ưu đãi của ngân hàng.
              </li>
            </ul>
          </div>
        }
        showButton
        buttonText="Nhấn để gọi"
        buttonHref={ROUTES.CALL_NOW}
        linkTag
        image={bannerImages[14]}
        className="pb-20 bg-[#F0F2FE]"
      />
      <InfoSection
        title="Giao dịch như thế thì có bị LỘ THÔNG TIN VÀ AN TOÀN KHÔNG?"
        content={
          <div className="font-bold flex flex-col gap-2">
            <ul className="list-disc ms-5">
              <li>
                Đây là hình thức mua hàng hóa nên thông tin thẻ là không thể lấy
                cắp.
              </li>
              <li>
                Hình thức khá là an toàn vì giao dịch ở cửa hàng và nhận tiền
                mặt hoặc chuyển khoản ngay khi cà thẻ.
              </li>
            </ul>
          </div>
        }
        showButton
        buttonText="Liên Hệ Chi Nhánh Gần Nhất"
        buttonHref={ROUTES.ZALO_PROFILE}
        linkTag
        image={bannerImages[15]}
        className="pb-20 bg-white"
        reverse
      />
      <Solutions />
    </div>
  );
};

export default Rollover;
