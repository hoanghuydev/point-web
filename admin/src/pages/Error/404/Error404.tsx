import { useEffect, useRef, useState } from 'react';

const Error404 = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const timeoutRef = useRef<number | null>(null);
  useEffect(() => {
    setIsLoading(true);
    timeoutRef.current = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      {isLoading ? (
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#291D4C] mb-4"></div>
          <p className="text-xl">Đang tải...</p>
        </div>
      ) : (
        <>
          <h1 className="text-4xl font-bold">404</h1>
          <p className="text-2xl">Trang không tồn tại</p>
        </>
      )}
    </div>
  );
};

export default Error404;
