import MissionTable from './components/MissionTable.tsx';

const Mission = () => {
  return (
    <>
      <h1 className="mb-6 text-3xl text-[#291D4C] font-bold">
        Nhiệm vụ hằng ngày
      </h1>
      <div className="w-[100%] overflow-x-auto">
      <MissionTable />
      </div>
    </>
  );
};

export default Mission;
