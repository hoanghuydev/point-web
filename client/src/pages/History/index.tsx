import React from 'react';
import HistoryTaskTable from '@/components/HistoryTaskTable.tsx';

const History = () => {
  return (
    <>
      <div className="mb-6 text-3xl text-[#291D4C] font-bold">Lịch sử nhiệm vụ</div>
      <HistoryTaskTable />
    </>
  );
};

export default History;
