import CommonBanner from '@/components/CommonBanner';
import InfoSection from '@/components/InfoSection';
import { ROUTES } from '@/utils/constant';
// Import list image instead of import one by one
const bannerImages: string[] = [];
// Using import.meta.glob
const imageModules = import.meta.glob('/src/assets/page4/*.webp', { eager: true });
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
const Jobs = () => {
    return (
    <div>
      <CommonBanner
        mainTitle="Hướng Dẫn Các Công Việc"
        subtitle="Từng Bước Thao Tác Làm Nhiệm Vụ Rõ Ràng Chi Tiết"
        description="Hoàn Toàn Miễn Phí - Cam Kết Không Thu Phí CTV"
        additionalText="Hoạt động đều đặn, nhiệm vụ mỗi ngày, kiếm thêm thu nhập online hoàn toàn miễn phí"
      />
      <InfoSection
        title="Đăng bài viết với nội dung có sẵn lên tường Facebook / trang cá nhân Zalo / Viber, và các nền tảng mạng xã hội"
        content={
          <div className="font-bold flex flex-col gap-[6px]">
            <p>Bước 1: Mở điện thoại hoặc máy tính lên.</p>
            <p>
              {' '}
              Bước 2: Tìm và mở ứng dụng Facebook, Zalo, hoặc Viber (hoặc bất kỳ
              ứng dụng mạng xã hội nào bạn muốn).
            </p>
            <p>
              Bước 3: Tìm nút "Đăng bài" (thường là một ô chữ hoặc một hình
              vuông có biểu tượng "cây bút" hoặc "máy ảnh").
            </p>
            <p>
              Bước 4: Copy và dán (hoặc nhập) nội dung có sẵn vào ô đó. Nội dung
              này có thể là một đoạn văn, một câu, hoặc một bức ảnh.
            </p>
            <p>Bước 5: Nhấn "Đăng" để chia sẻ bài viết lên trang của bạn.</p>
          </div>
        }
        showButton
        buttonText="Đăng ký ngay"
        buttonHref={ROUTES.REGISTER}
        image={bannerImages[1]}
        className="pb-20 bg-[#F0F2FE]"
        reverse
      />
      <InfoSection
        title="Đăng bài viết với nội dung có sẵn lên một group Facebook cụ thể nào đó có đường address link dẫn cụ thể"
        content={
          <div className="font-bold flex flex-col gap-2">
            <div className="font-bold flex flex-col gap-[6px]">
              <p>Bước 1: Mở ứng dụng Facebook trên điện thoại hoặc máy tính</p>
              <p>
                Bước 2: Tìm và mở group Facebook mà bạn được yêu cầu đăng bài.
                Có thể dùng đường link (địa chỉ web) mà bạn được cung cấp để vào
                group đó.
              </p>
              <p>Bước 3: Nhấn vào "Viết bài" hoặc "Đăng bài" trong group.</p>
              <p>Bước 4: Copy và dán (hoặc nhập) nội dung có sẵn vào ô đó.</p>
              <p>Bước 5: Nhấn "Đăng" để bài viết xuất hiện trong group.</p>
            </div>
          </div>
        }
        showButton
        buttonText="Đăng ký ngay"
        buttonHref={ROUTES.REGISTER}
        image={bannerImages[2]}
        className="py-20 bg-[#F0F2FE]"
      />
      <InfoSection
        title="Hướng dẫn xem quảng cáo trên một trang web nào đó trong 30 giây có đường address link dẫn cụ thể"
        content={
          <div className="font-bold flex flex-col gap-2">
            <div className="font-bold flex flex-col gap-[6px]">
              <p>
                Bước 1: Mở trình duyệt web (Chrome, Safari, hoặc ứng dụng duyệt
                web khác).
              </p>
              <p>
                Bước 2: Nhập vào đường link (địa chỉ web) mà bạn được cung cấp.
              </p>
              <p>
                Bước 3: Khi trang web mở ra, bạn sẽ thấy một quảng cáo. Nhìn vào
                quảng cáo trong 30 giây (thời gian có thể tính bằng cách nhìn
                đồng hồ hoặc nghe mẹ nhắc).
              </p>
              <p>
                Bước 4: Sau 30 giây, bạn có thể đóng trang web hoặc làm theo
                hướng dẫn tiếp theo nếu có.
              </p>
            </div>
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
        title="Hướng dẫn tải một ứng dụng trên IOS"
        content={
          <div className="font-bold flex flex-col gap-2">
            <div className="font-bold flex flex-col gap-[6px]">
              <p>Bước 1: Mở App Store trên điện thoại iPhone của bạn.</p>
              <p>Bước 2: Gõ tên ứng dụng mà bạn cần tải vào ô tìm kiếm.</p>
              <p>Bước 3: Chọn ứng dụng đó trong kết quả tìm kiếm.</p>
              <p>Bước 4: Nhấn vào nút "Tải" (hoặc biểu tượng đám mây).</p>
              <p>
                Bước 5: Chờ một chút để ứng dụng tải về và cài đặt vào điện
                thoại của bạn.
              </p>
              <p>Bước 6: Khi tải xong, bạn có thể mở ứng dụng và sử dụng.</p>
            </div>
          </div>
        }
        showButton
        buttonText="Hướng Dẫn Hệ Thống AFF"
        buttonHref={ROUTES.INCOME}
        image={bannerImages[4]}
        className="pb-20 bg-[#F0F2FE]"
      />
      <InfoSection
        title="Hướng dẫn tải một ứng dụng chỉ định trên Android"
        content={
          <div className="font-bold flex flex-col gap-2">
            <p>Bước 1: Mở Google Play Store trên điện thoại Android của bạn.</p>
            <p>Bước 2: Gõ tên ứng dụng mà bạn cần tải vào ô tìm kiếm.</p>
            <p>Bước 3: Chọn ứng dụng đó trong kết quả tìm kiếm.</p>
            <p>Bước 4: Nhấn vào nút "Cài đặt".</p>
            <p>
              Bước 5: Chờ một chút để ứng dụng tải về và cài đặt vào điện thoại
              của bạn.
            </p>
            <p>Bước 6: Khi tải xong, bạn có thể mở ứng dụng và sử dụng.</p>
          </div>
        }
        showButton
        buttonText="Hướng Dẫn Hệ Thống AFF"
        buttonHref={ROUTES.INCOME}
        image={bannerImages[5]}
        className="pb-20 bg-[#F0F2FE]"
        reverse
      />
    </div>
    );
};

export default Jobs;
