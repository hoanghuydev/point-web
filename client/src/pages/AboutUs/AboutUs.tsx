import InfoSection from '@/components/InfoSection';
import bannerImage1 from '@/assets/page1/1.webp';
import { ROUTES } from '@/utils/constant';
import WhyRewardSection from '../../components/WhyRewardSection';

const AboutUs = () => {
  return (
    <div>
      <InfoSection
        title="Chúng Tôi Là Ai ???"
        content={
          <div className="font-bold flex flex-col gap-4">
            <p>
              Chúng tôi là một nhóm lập trình viên nhỏ ,với hơn 10 thành viên
              trẻ năng động và nhiệt huyết ,với mong muốn chia sẻ công việc và
              các định hướng công nghệ tốt hơn tới cộng đồng <span className=""></span>
            </p>
            <p>
              Chúng tôi xây dựng các website, chúng tôi xây dựng các ứng dụng
              trên điện thoại cho khách hàng, sau đó, chúng tôi nhận được các
              yêu cầu (OFFERS) của khách hàng .
            </p>
            <p>
              Các yêu cầu đó rất cụ thể, như truy cập 1 website trong thời gian
              nhất định, tải 1 app trên store, tải 1 game trên store, chơi
              game 10 phút mỗi ngày, ...... các yêu cầu đều được hướng dẫn cụ
              thể
              <br />
              Thắc mắc nhiều thông tin hơn ? Hãy đăng ký tài khoản Miễn Phí Ngay
              và trao đổi thêm với mọi người ở phía bên trong nha !!!!
            </p>
          </div>
        }
        image={bannerImage1}
        className="py-14 bg-[#F0F2FE]"
        showButton
        buttonText="Đăng Ký Ngay"
        buttonHref={ROUTES.REGISTER}
      />
      <WhyRewardSection />
    </div>
  );
};

export default AboutUs;
