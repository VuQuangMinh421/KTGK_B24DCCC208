import { useState } from "react";
import { Button } from "antd";
import useCourses from "./useCourses";
import Toolbar from "./ToolBar";
import CourseTable from "./CourseTable";
import CourseForm from "./CourseForm";
import useDebounce from "./useDebounce";
import { normalize } from "./search";


export default function App() {

    const { courses, add, edit, remove } = useCourses();

    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState(null);
    const [search, setSearch] = useState("");

    const keyword = useDebounce(search);

    const filtered = courses.filter(c =>
        normalize(c.name).includes(normalize(keyword))
    );

    return (
        <div style={{ padding: 24 }}>
            <span>ĐỀ 1: QUẢN LÝ KHÓA HỌC ONLINE <br /></span>
            <Toolbar setSearch={setSearch} />

            <Button type="primary"
                onClick={() => { setEditing(null); setOpen(true); }}>
                Thêm khóa học
            </Button>

            <CourseTable
                data={filtered}
                onEdit={(c: any) => { setEditing(c); setOpen(true); }}
                onDelete={(c: any) => remove(c.id)}
            />

            <CourseForm
                open={open}
                editing={editing}
                courses={courses}
                onCancel={() => setOpen(false)}
                onSubmit={(c: any) => {
                    editing ? edit(c) : add(c);
                    setOpen(false);
                }}
            />

        </div>
    );
}