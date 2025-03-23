import MissionTable from '@/components/MissionTable.tsx';

const Mission = () => {
  return (
    <div className="w-full flex flex-1 py-16 px-8">
      <div className="w-1/4">
        content
      </div>
      <div className="flex-1">
        <MissionTable />
      </div>
    </div>
  );

};

export default Mission;
