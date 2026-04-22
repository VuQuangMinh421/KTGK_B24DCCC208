import { Modal, Form, Input, Select, InputNumber } from "antd";
import { useEffect } from "react";
import { teachers } from "./teacherList";
import { CourseStatus } from "./course";

export default function CourseForm({
    open, editing, onSubmit, onCancel, courses }: any) {

    const [form] = Form.useForm();

    useEffect(() => {
        if (open) {
            editing ? form.setFieldsValue(editing) : form.resetFields();
        }
    }, [open, editing]);

    const submit = async () => {
        const values = await form.validateFields();

        const duplicate = courses.find(
            (c: any) => c.name === values.name && c.id !== editing?.id
        );

        if (duplicate) {
            form.setFields([{ name: "name", errors: ["Tên trùng"] }]);
            return;
        }

        onSubmit({
            id: editing?.id || Date.now().toString(),
            ...values
        });
    };

    return (
        <Modal visible={open} onOk={submit} onCancel={onCancel}>
            <Form form={form} layout="vertical">

                <Form.Item name="name" label="Tên"
                    rules={[{ required: true }, { max: 100 }]}>
                    <Input />
                </Form.Item>

                <Form.Item name="teacherId" label="Giảng viên"
                    rules={[{ required: true }]}>
                    <Select options={teachers.map(t => ({
                        label: t.name, value: t.id
                    }))} />
                </Form.Item>

                <Form.Item name="students" label="Học viên"
                    rules={[{ required: true }]}>
                    <InputNumber min={0} style={{ width: "100%" }} />
                </Form.Item>

                <Form.Item name="description" label="Mô tả"
                    rules={[{ required: true }]}>
                    <Input.TextArea />
                </Form.Item>

                <Form.Item name="status" label="Trạng thái"
                    rules={[{ required: true }]}>
                    <Select options={Object.values(CourseStatus)
                        .map(s => ({ label: s, value: s }))} />
                </Form.Item>

            </Form>
        </Modal>
    )
}