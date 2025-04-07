import HistoryTaskTable from './components/HistoryTaskTable';

const History = () => {
  return (
    <>
      <h1 className="mb-6 text-3xl text-[#291D4C] font-bold">
        Lịch sử nhiệm vụ
      </h1>
      <div className="w-[100%] overflow-x-auto">
      <HistoryTaskTable />
      </div>
    </>
  );
};

export default History;
