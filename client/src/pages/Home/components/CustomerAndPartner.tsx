import Button from '@/components/Button';
import { ROUTES } from '@/utils/constant';
import { FaArrowRight } from 'react-icons/fa6';
import Testimonial, { TestimonialProps } from '@/components/Testimonial';

const CustomerAndPartner: React.FC = () => {
  const testimonials: TestimonialProps[] = [
    {
      content:
        'Chiến dịch marketing 10.000 users thành công tốt đẹp, quá tuyệt vời !!!',
      author: 'Anonymous',
      date: '10/01/2025',
    },
    {
      content:
        'Tôi không ngờ truyền thông online mang tới nhiều tác dụng như vậy, cảm ơn team đã hỗ trợ giúp đỡ.',
      author: 'Anonymous',
      date: '10/01/2025',
    },
    {
      content: 'Hiệu quả !!! Rẻ tiền !!! Nhanh Gọn !!! GREAT JOB !!!!',
      author: 'Anonymous',
      date: '10/01/2025',
    },
  ];

  return (
    <div className="py-10 px-4 bg-gray-50">
      <h2 className="text-center text-4xl text-[#291D4C] font-medium mb-8">
        Các đối tác và khách hàng của chúng tôi
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {testimonials.map((testimonial, index) => (
          <Testimonial
            key={index}
            content={testimonial.content}
            author={testimonial.author}
            date={testimonial.date}
          />
        ))}
      </div>

      <div className="flex justify-center mt-6">
        <Button
          secondary
          className="p-2 ps-3 items-center justify-center lg:flex hidden"
          icon={
            <div className="bg-[#291d4c] text-white rounded-md w-8 h-8 grid place-items-center">
              <FaArrowRight />
            </div>
          }
          href={ROUTES.LOGIN}
        >
          <p className="font-normal">Tham Gia Ngay</p>
        </Button>
      </div>
    </div>
  );
};

export default CustomerAndPartner;
