import React from 'react';
import OrderTable from './components/OrderTable';

const Order = () => {
  return (
    <>
    <h1 className="mb-6 text-3xl text-[#291D4C] font-bold">
      Đơn hàng
    </h1>
    <div className="w-[100%] overflow-x-auto">
    <OrderTable />
    </div>
  </>
  );
};

export default Order;
