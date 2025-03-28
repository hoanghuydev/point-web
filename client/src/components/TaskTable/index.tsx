import { Pagination, Table, Tag } from 'antd';
import { Task, TaskStatus,  } from '@/models';
import { useSelector } from 'react-redux';
import { authStateSelector } from '@redux/selector.ts';

import Button from '@/components/Button.tsx';
import Column from 'antd/es/table/Column';
import { ColumnsType } from 'antd/es/table';

const types = {
  'NORMAL': <Tag color="success">Thường</Tag>,
  'SETTLEMENT': <Tag color="warmning  ">Đại lý</Tag>,

};


interface TaskTableProps {
  loading?: boolean;
  data: Task[];
  limit?: number;
  total?: number;
  page?: number;
  onPageChange?: (page: number) => void;
  onTakeTask?: (id: string) => void;
  onCancelTask?: (id: string) => void;
  onCompleteTask?: (id: string) => void;
  columns: ColumnsType<Task>;
}

const TaskTable = ({
                     onPageChange,
                     page,
                     limit,
                     data,
                     total,
                     loading,
                     columns,
                     onCancelTask,
                     onCompleteTask,
                     onTakeTask,
                   }: TaskTableProps) => {


  const { me } = useSelector(authStateSelector);


  function Action({ task }: { task: Task }) {

    if (task.status == TaskStatus.PENDING && onTakeTask)
      return (<Button className="text-[#291D4C] p-2 text-center min-w-[100px] bg-[#D9D8FF]"
                      onClick={() => onTakeTask(task._id)}>
        Nhận
      </Button>);
    if (task.status == TaskStatus.IN_PROGRESS && task.assignedTo == me?._id) {
      return (
        <>
          {onCancelTask && <Button className="text-[#fff] p-2 text-center min-w-[100px] bg-[#F94242]"
                                   onClick={() => onCancelTask(task._id)}>
            Hủy
          </Button>}
          {
            onCompleteTask && <Button className="text-[#fff] p-2 text-center min-w-[100px] bg-[#00FC91]">
              Hoàn thành
            </Button>
          }
        </>
      );

    }
  }

  return (
    <div className="w-[100%]">
      <Table<Task>
        loading={loading}
        dataSource={data}
        columns={columns}
        bordered={true}
        pagination={false}>
        <Column<Task> title=""
                      render={(_, task) => <div className="flex justify-center gap-5"><Action task={task} /></div>} />
      </Table>
      <div className="py-5 bg-[#F0F2FE]" style={{
        borderWidth: '1px',
        borderColor: '#D9D8FF',
        borderTop: 0,
        borderBottomLeftRadius: 10,
        borderBottomRightRadius: 10,
      }}>
        <Pagination disabled={loading}
                    current={page}
                    total={total}
                    align="center"
                    pageSize={limit}
                    onChange={(page) => onPageChange && onPageChange(page)}
        />
      </div>
    </div>
  );
};


const TaskTableHeader = ({ text }: { text: string | number }) => {
  return <span className="font-bold text-[18px]">{text}</span>;
};

TaskTable.Header = TaskTableHeader;

export default TaskTable;