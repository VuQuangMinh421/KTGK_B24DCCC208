import { Table, Button, Popconfirm, message } from "antd";
import { teachers } from "./teacherList";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { Tag } from "antd";


const teacherName = (id: string) =>
    teachers.find(t => t.id === id)?.name;

const teacherFilters = teachers.map(t => ({
    text: t.name,
    value: t.id,
}));

const statusFilters = [
    { text: "Đang mở", value: "Đang mở" },
    { text: "Tạm dừng", value: "Tạm dừng" },
    { text: "Đã kết thúc", value: "Đã kết thúc" },
];

const statusColor: { [key: string]: string } = {
    "Đang mở": "green",
    "Tạm dừng": "orange",
    "Đã kết thúc": "red",
};

export default function CourseTable({ data, onEdit, onDelete }: any) {

    return (
        <Table
            rowKey="id"
            dataSource={data}
            columns={[
                { title: "Tên", dataIndex: "name", width: 200, align: "center" },
                {
                    title: "Giảng viên",
                    dataIndex: "teacherId",
                    filters: teacherFilters, align: "center", width: 150,

                    onFilter: (value, record) =>
                        record.teacherId === value,

                    render: (teacherId: string) =>
                        teachers.find(t => t.id === teacherId)?.name,
                },
                {
                    title: "Học viên",
                    dataIndex: "students", align: "center", width: 200,
                    sorter: (a, b) => a.students - b.students
                },
                {
                    title: "Trạng thái",
                    dataIndex: "status",
                    filters: statusFilters,
                    align: "center", width: 150,

                    onFilter: (value, record) =>
                        record.status === value,

                    render: (status: string) => (
                        <Tag color={statusColor[status]}>
                            {status}
                        </Tag>
                    ),
                },
                {
                    title: "Action", align: "center", width: 100,
                    render: (_, r) => (
                        <>
                            <Button onClick={() => onEdit(r)} icon={<EditOutlined />} />

                            <Popconfirm title="Xóa?"
                                onConfirm={() => {
                                    if (r.students > 0) {
                                        message.error("Không thể xóa");
                                        return;
                                    }
                                    else{
                                        alert("Khóa học đã được xóa");
                                        onDelete(r);
                                    }
                                }}>
                                <Button danger icon={<DeleteOutlined />} />
                            </Popconfirm>
                        </>
                    )
                }
            ]}
        />
    )
}