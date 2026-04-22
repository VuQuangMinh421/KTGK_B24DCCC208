import { Input } from "antd";

export default function Toolbar({ setSearch }: any) {
    return (
        <Input.Search
            placeholder="Tìm khóa học..."
            allowClear
            style={{ width: 300, marginBottom: 16 }}
            onChange={e => setSearch(e.target.value)}
        />
    )
}