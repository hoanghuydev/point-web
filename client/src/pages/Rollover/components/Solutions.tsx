import CardSEO, { CardSEOProps } from '@/components/CardSEO';
import saveMoney from '@/assets/save_money.webp';
import searchIcon from '@/assets/search.webp';
import giftIcon from '@/assets/gift.webp';
import earnIcon from '@/assets/earn.webp';
const listReason: CardSEOProps[] = [
  {
    icon: saveMoney,
    title: 'Luôn có nhiều cách hơn để lựa chọn',
    content:
      'Chúng tôi làm việc với hàng trăm công ty để tìm ra nhiều cách giúp bạn tiết kiệm hàng chục hóa đơn.',
  },
  {
    icon: giftIcon,
    title: 'Phần thưởng cũng như tiết kiệm',
    content:
      'Ngoài những khoản tiết kiệm lớn bạn có thể được thực hiện với chúng tôi ,chúng tôi hiện còn đang cung cấp cho bạn nhiều phần thưởng hơn nữa khi bạn tham gia Cộng đồng của chúng tôi .',
  },
  {
    icon: searchIcon,
    title: 'Hỗ trợ bạn mọi lúc',
    content:
      'Chúng tôi đồng hành cùng bạn lâu dài. Chúng tôi không ngừng tìm kiếm những ưu đãi tốt hơn cho bạn, để bạn có thể tiết kiệm tiền liên tục, nhiều lần.',
  },
  {
    icon: earnIcon,
    title: 'Tăng tốc việc tiết kiệm',
    content:
      'Chúng tôi đã giúp 13 triệu người trên khắp Việt nam tiết kiệm tối đa cho các hóa đơn gia đình và tài chính – tại sao bạn không tham gia cùng họ? ',
  },
];
const Solutions = () => {
  return (
    <div className="grid place-items-center bg-[#F0F2FE] py-12">
      <div className="md:container px-4 md:px-0 flex gap-4 flex-col">
        <h3 className="text-[24px] md:text-[38px] text-[#291D4C] text-center font-bold">
          Tại Sao Tôi Lại Được Nhận Thưởng Nhờ Làm Nhiệm Vụ Online ???
        </h3>
        <p className="text-[14px] md:text-[18px] text-[#291D4C] text-center">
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

export default Solutions;
