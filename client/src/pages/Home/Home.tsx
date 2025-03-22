import InfoSection from '@/components/InfoSection';
import WhyRewardSection from '../../components/WhyRewardSection';
import CustomerAndPartner from './components/CustomerAndPartner';
import CommonQuestions from '@/components/CommonQuestions';
import HowWebsiteWorks from '@/components/HowWebsiteWorks';
import ContactSection from '@/components/ContactSection';
import CommonBanner from '@/components/CommonBanner';
import { ROUTES } from '@/utils/constant';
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
const Home = () => {
  return (
    <div>
      <CommonBanner
        mainTitle="Tuyển Dụng Cộng Tác Viên Online"
        subtitle="Làm việc trên mạng internet , facebook , zalo ,discord,TiKTok, shopee"
        description="Hoàn Toàn Miễn Phí - Cam Kết Không Thu Tiền Phí CTV"
        additionalText="Hoạt động đều đặn , nhiệm vụ mỗi ngày , kiếm thêm thu nhập online hoàn toàn miễn phí"
      />
      <InfoSection
        title="Bạn Đã Từng Làm Các Nhiệm Vụ Trên Mạng Internet Rồi ?"
        content={
          <div className="font-bold flex flex-col gap-[6px]">
            <p>
              Chưa một bên cung cấp nào có thể có các nhiệm vụ mới và hoàn thiện
              như chúng tôi !!!{' '}
            </p>
            <p>Các chuỗi nhiệm vụ cập nhật mới liên tục mỗi ngày !!!!</p>
            <p>
              Cam kết FREE 100% không thu phí , không đặt cọc , không bắt thanh
              toán tiền , không cần bạn cung cấp bất cứ chi phí gì cho các hoạt
              động trên hệ thống của chúng tôi .
            </p>
            <p>
              Một ngày , bạn chỉ việc đăng nhập vào tài khoản , nhận các nhiệm
              vụ Hoàn Toàn Miễn Phí , và hoàn thành nó theo hướng dẫn , và nhận
              thưởng .
            </p>
            <p>
              Đã sẵn sàng để nhận thưởng ? Hãy đăng ký một tài khoản Hoàn Toàn
              Miễn Phí , và Cam Kết Miễn Phí Trọn Đời !!!!!
            </p>
          </div>
        }
        showButton
        buttonText="Đăng ký ngay"
        buttonHref={ROUTES.REGISTER}
        image={bannerImages[13]}
        className="pb-20 bg-[#F0F2FE]"
        reverse
      />
      <div className="bg-[#F0F2FE] py-2">
        <p className="italic text-[16px] text-[#291D4C] text-center">
          * Thu nhập tối đa một ngày có thể lên tới 10$ !!!
        </p>
      </div>
      <InfoSection
        title="Chúng Tôi Là Ai ???"
        content={
          <div className="font-bold flex flex-col gap-2">
            <p>
              Chúng tôi là một nhóm lập trình viên nhỏ ,với hơn 10 thành viên
              trẻ năng động và nhiệt huyết ,với mong muốn chia sẻ công việc và
              các định hướng công nghệ tốt hơn tới cộng đồng .
            </p>
            <p>
              Chúng tôi xây dựng các website , chúng tôi xây dựng các ứng dụng
              trên điện thoại cho khách hàng , sau đó , chúng tôi nhận được các
              yêu cầu (OFFERS) của khách hàng .
            </p>
            <p>
              Các yêu cầu đó rất cụ thể , như truy cập 1 website trong thời gian
              nhất định , tải 1 app trên store , tải 1 game trên store , chơi
              game 10 phút mỗi ngày, ...... các yêu cầu đều được hướng dẫn cụ
              thể .
            </p>
            <p>
              Thắc mắc nhiều thông tin hơn ? Hãy đăng ký tài khoản Miễn Phí Ngay
              và trao đổi thêm với mọi người ở phía bên trong nha !!!!
            </p>
          </div>
        }
        showButton
        buttonText="Đăng ký ngay"
        buttonHref={ROUTES.REGISTER}
        image={bannerImages[14]}
        className="pb-20 bg-[#F0F2FE]"
      />
      <InfoSection
        title="Nhận Thưởng Ngay Sau Khi Đăng Ký !!!!"
        content={
          <div className="font-bold flex flex-col gap-2">
            <p>
              Nếu bạn đăng ký dựa trên một đường link giới thiệu , bạn sẽ được
              nhận 1 phần thưởng nhỏ , và đương nhiên , người sở hữu đường link
              giới thiệu đó sau khi giới thiệu cho bạn và bạn đăng ký , họ cũng
              được 1 phần thưởng nhỏ .
            </p>
            <p>
              Hệ Thống Phát Triển Marketing Affilicate Chuẩn Thế Giới !!!!!!
            </p>
            <p>
              Tăng thu nhập của bạn mỗi ngày , và giúp bạn của bạn tăng thu nhập
              mỗi ngày .
            </p>
          </div>
        }
        showButton
        buttonText="Hướng Dẫn Hệ Thống AFF"
        buttonHref={ROUTES.INCOME}
        image={bannerImages[15]}
        className="pb-20 bg-[#F0F2FE]"
        reverse
      />
      <WhyRewardSection />
      <CustomerAndPartner />
      <CommonQuestions />
      <HowWebsiteWorks />
      <ContactSection />
    </div>
  );
};

export default Home;
