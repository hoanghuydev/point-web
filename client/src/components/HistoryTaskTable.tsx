import { JSX, useEffect, useState } from 'react';
import { Pagination, Table, Tag } from 'antd';
import { Task, TaskStatus, TaskType } from '@/models';
import { useSelector } from 'react-redux';
import { authStateSelector } from './../redux/selector.ts';
import Button from '@/components/Button.tsx';
import taskAssignmentService from '@features/task/taskAssignmentService.ts';

const { Column } = Table;


export const taskTypeMap: Record<TaskType, JSX.Element> = {
  [TaskType.NORMAL]: <span>Thường</span>,
  [TaskType.SETTLEMENT]: <span>Đại Lý</span>

};

export const statusMap: Record<TaskStatus, JSX.Element> = {
  PENDING: <Tag color="default">Đang chờ</Tag>,
  IN_PROGRESS: <Tag color="processing">Đang xử lý</Tag>,
  COMPLETED: <Tag color="success">Hoàn thành</Tag>,
  CANCELLED: <Tag color="error">Đã hủy</Tag>,
  SUBMITTED: <Tag color="blue">Đã gửi</Tag>,
  REJECTED: <Tag color="red">Bị từ chối</Tag>,
  APPROVED: <Tag color="green">Đã phê duyệt</Tag>,
};


const HistoryTaskTable = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);
  const [total, setTotal] = useState(1);
  const [loading, setLoading] = useState(false);
  const { me } = useSelector(authStateSelector);

  useEffect(() => {
    console.log(currentPage);
    if (loading) return;
    setLoading(true);
    // chưa xử lý error
    taskAssignmentService.getTookTasks({limit, page: currentPage})
      .then(value => {
        console.log(value);
        setLimit(value.limit);
        setTotal(value.totalItems);
        setTasks(value.data);
      })
      .finally(() => setLoading(false));
  }, [currentPage, limit]);


  function handleComplete(id: string) {
    taskAssignmentService.completeTask(id)
      .then((task) => {
        console.log(task);
        const newData = tasks.map(t => t._id === id ? task : t);
        setTasks(newData);
      });
  }

  function handleCancel(id: string) {
    taskAssignmentService.cancelTask(id)
      .then((task) => {
        console.log(task);
        const newData = tasks.map(t => t._id === id ? task : t);
        setTasks(newData);
      });
  }


  function Action({ task }: { task: Task }) {


    if (task.status == TaskStatus.IN_PROGRESS && task.assignedTo == me?._id) {
      return (
        <>
          <Button className="text-[#fff] p-2 text-center min-w-[100px] bg-[#F94242]" onClick={() => handleCancel(task._id)}>
            Hủy
          </Button>
          <Button className="text-[#fff] p-2 text-center min-w-[100px] bg-[#00FC91]" onClick={() => handleComplete(task._id)}>
            Hoàn thành
          </Button>
        </>
      );


    }


    return <></>;
  }

  return (
    <div className="w-[100%]">
      <Table<Task>
        loading={loading}
        dataSource={tasks}
        bordered={true}
        pagination={false}>
        <Column<Task> dataIndex="title" title={<TableHeader text="Nhiệm vụ" />} render={(text) => (<div>
          <span className="font-bold">{text}</span>
        </div>)} />
        <Column<Task> className="" dataIndex="description" title={<TableHeader text="Mô tả" />} render={(text) => (<div>
          <span className="font-bold">{text}</span>
        </div>)} />
        <Column<Task> dataIndex="points" title={<TableHeader text="Điểm thưởng" />} render={(text) => (<div>
          <span className="font-bold">{text}</span>
        </div>)} />
        <Column<Task> dataIndex="type" title={<TableHeader text="Loại" />} render={(value: TaskType) => taskTypeMap[value]} />
        <Column<Task> dataIndex="status" title={<TableHeader text="Trạng thái" />} render={(value: TaskStatus) => statusMap[value]} />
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
                    current={currentPage}
                    total={total}
                    align="center"
                    pageSize={limit}
                    onChange={(page) => setCurrentPage(page)}
        />
      </div>
    </div>
  );
};


function TableHeader({ text }: { text: string | number }) {
  return <span className="font-bold text-[18px]">{text}</span>;
}


export default HistoryTaskTable;