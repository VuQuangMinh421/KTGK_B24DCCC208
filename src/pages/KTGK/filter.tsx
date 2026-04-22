import { Input } from "antd";

export default function Toolbar({ setSearch }: any) {
    return (
        <Input.Search
            placeholder="Tìm khóa học..."
            allowClear
            onChange={e => setSearch(e.target.value)}
            style={{ width: 300 }}
        />
    );
}