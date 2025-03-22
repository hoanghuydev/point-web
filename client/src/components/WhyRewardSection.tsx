import CardSEO, { CardSEOProps } from '@/components/CardSEO';
import saveMoney from '@/assets/save_money.webp';
import searchIcon from '@/assets/search.webp';
import giftIcon from '@/assets/gift.webp';
import earnIcon from '@/assets/earn.webp';
const listReason: CardSEOProps[] = [
  {
    icon: saveMoney,
    title: 'NV Social Network',
    content:
      'Bạn đăng một nội dung bài lên Facebook / Zalo / Telegram / Viber / Whatsapp ,....\nBạn có thể kiểm tra kỹ nội dung bài đăng , hoàn toàn hợp lý và nội dung tốt .',
  },
  {
    icon: giftIcon,
    title: 'Nhận Thưởng Mỗi Ngày',
    content:
      'Hệ thống nhiệm vụ đa dạng , cập nhật mỗi ngày , liên tục thay đổi nội dung đa dạng hóa , khổng tnùng lặp , không spam , không bị report social network.',
  },
  {
    icon: searchIcon,
    title: 'Tìm Kiếm App/Game',
    content:
      'Hãy tìm kiếm một app / game trên cửa hàng store theo hướng dẫn , tài nó về , và nhận thưởng !!!!!',
  },
  {
    icon: earnIcon,
    title: 'Chơi Game/Sử dụng app',
    content:
      'Nếu bạn tiến hành chơi game , theo chỉ dẫn , mỗi khung thời gian cũng được nhận thưởng thêm .Nếu bạn sử dụng app , theo chỉ dẫn , bạn cũng được nhận thưởng .',
  },
];
const WhyRewardSection = () => {
  return (
    <div className="grid place-items-center bg-[#F0F2FE] py-8">
      <div className="md:container px-4 md:px-0 flex gap-4 flex-col">
        <h3 className="text-[24px] md:text-[38px] text-[#291D4C] text-center font-bold">
          Tại Sao Tôi Lại Được Nhận Thưởng Nhờ Làm Nhiệm Vụ Online ???
        </h3>
        <p className="text-[14px] mb-2 md:text-[18px] text-[#291D4C] text-center">
          Hệ thống nhiệm vụ của chúng tôi hoàn toàn hợp pháp , không vi phạm ,và
          hoàn toàn dựa trên tinh thần Tự Nguyện Làm , không ép buộc .
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {listReason.map((reason, index) => (
            <CardSEO
              key={index}
              icon={reason.icon}
              title={reason.title}
              content={reason.content}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhyRewardSection;
