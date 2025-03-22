import InfoSection from '@/components/InfoSection';
import CommonBanner from '@/components/CommonBanner';
import { ROUTES } from '@/utils/constant';
// Import list image instead of import one by one
const bannerImages: string[] = [];
// Using import.meta.glob
const imageModules = import.meta.glob('/src/assets/page3/*.webp', { eager: true });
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

const Income = () => {
  return (
    <div>
      <CommonBanner
        mainTitle="Công Việc Làm Online"
        subtitle="Làm việc tại bất cứ đâu bạn muốn !!! Hoàn Toàn Tự Do Và Miễn Phí !!!"
        description="Hoàn Toàn Miễn Phí - Cam Kết Không Thu Tiền Phí CTV"
        additionalText="Làm nhiệm vụ mỗi ngày , kiếm thêm thu nhập online hoàn toàn miễn phí"
      />
      <InfoSection
        title="Làm cách nào để kiếm thêm thu nhập bằng việc làm nhiệm vụ?"
        content={
          <div className="font-bold flex flex-col gap-[6px]">
            <p>
              Đăng ký và tham gia hệ thống nhiệm vụ: Trước tiên, bạn cần đăng ký
              và tham gia vào nền tảng cung cấp hệ thống nhiệm vụ trả thưởng
              bằng điểm (point).
            </p>
            <p>
              Chúng tôi yêu cầu bạn tạo tài khoản và xác minh các thông tin cá
              nhân.
            </p>
          </div>
        }
        showButton
        buttonText="Đăng ký ngay"
        buttonHref={ROUTES.REGISTER}
        image={bannerImages[1]}
        className="pb-20 bg-[#F0F2FE]"
        reverse
      />
      <div className="bg-[#F0F2FE] py-2">
        <p className="italic text-[16px] text-[#291D4C] text-center">
          * Thu nhập tối đa một ngày có thể lên tới 10$ !!!
        </p>
      </div>
      <InfoSection
        title="Chọn các nhiệm vụ phù hợp"
        content={
          <div className="font-bold flex flex-col gap-2">
            <p>
              Các nhiệm vụ có thể bao gồm việc tham gia khảo sát, xem quảng cáo,
              tải ứng dụng, hay tham gia các chiến dịch marketing (offer mmo).
              Hãy chọn các nhiệm vụ mà bạn có thể hoàn thành dễ dàng và nhanh
              chóng để tối ưu hóa thu nhập.
            </p>
            <p>
              Hãy chọn các nhiệm vụ mà bạn có thể hoàn thành dễ dàng và nhanh
              chóng để tối ưu hóa thu nhập.
            </p>
          </div>
        }
        showButton
        buttonText="Đăng ký ngay"
        buttonHref={ROUTES.REGISTER}
        image={bannerImages[2]}
        className="py-20 bg-[#F0F2FE]"
      />
      <InfoSection
        title="Hoàn thành nhiệm vụ đúng yêu cầu"
        content={
          <div className="font-bold flex flex-col gap-2">
            <p>
              Mỗi nhiệm vụ sẽ có các yêu cầu cụ thể, như trả lời câu hỏi, thực
              hiện hành động trong ứng dụng, hoặc tham gia vào các chiến dịch
              tiếp thị.
            </p>
            <p>Đảm bảo bạn hoàn thành đúng các yêu cầu này để nhận đủ điểm.</p>
          </div>
        }
        showButton
        buttonText="Hướng Dẫn Hệ Thống AFF"
        buttonHref={ROUTES.INCOME}
        image={bannerImages[3]}
        className="pb-20 bg-[#F0F2FE]"
        reverse
      />
      <InfoSection
        title="Làm nhiều nhiệm vụ để tăng thu nhập"
        content={
          <div className="font-bold flex flex-col gap-2">
            <p>
              Để kiếm được nhiều thu nhập hơn, bạn có thể làm nhiều nhiệm vụ mỗi
              ngày, đặc biệt là khi có các nhiệm vụ bonus hoặc các chiến dịch
              đặc biệt với thưởng cao hơn.
            </p>
          </div>
        }
        showButton
        buttonText="Hướng Dẫn Hệ Thống AFF"
        buttonHref={ROUTES.INCOME}
        image={bannerImages[4]}
        className="pb-20 bg-[#F0F2FE]"
      />
      <InfoSection
        title="Sử dụng các ứng dụng, website hoặc dịch vụ hỗ trợ"
        content={
          <div className="font-bold flex flex-col gap-2">
            <p>
              Nền tảng của chúng tôi cung cấp ứng dụng di động và website để bạn
              có thể tham gia vào các nhiệm vụ một cách thuận tiện mọi lúc, mọi
              nơi. Điều này giúp bạn tối đa hóa thời gian và công sức để kiếm
              thêm thu nhập.
            </p>
            <p>
              Điều này giúp bạn tối đa hóa thời gian và công sức để kiếm thêm
              thu nhập.
            </p>
          </div>
        }
        showButton
        buttonText="Đăng Ký Ngay"
        buttonHref={ROUTES.REGISTER}
        image={bannerImages[5]}
        className="pb-20 bg-[#F0F2FE]"
        reverse
      />
      <InfoSection
        title="Tận dụng các chương trình giới thiệu (Referral)"
        content={
          <div className="font-bold flex flex-col gap-2">
            <p>
              Hệ thống nhiệm vụ còn có chương trình giới thiệu, nơi bạn có thể
              mời bạn bè tham gia và nhận được phần thưởng khi họ hoàn thành
              nhiệm vụ. Đây là một cách tuyệt vời để tăng thu nhập mà không phải
              làm thêm nhiều nhiệm vụ.
            </p>
          </div>
        }
        showButton
        buttonText="Hướng Dẫn Hệ Thống AFF"
        buttonHref={ROUTES.INCOME}
        image={bannerImages[6]}
        className="pb-20 bg-[#F0F2FE]"
      />
    </div>
  );
};

export default Income;
