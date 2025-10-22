import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

interface Student {
    id: number;
    name: string;
    email: string;
}

export default function StudentApp() {
    const [students, setStudents] = useState<Student[]>([]);

    useEffect(() => {
        axios.get("https://jsonplaceholder.typicode.com/users")
            .then(res => setStudents(res.data))
            .catch(() => alert("Lỗi tải dữ liệu"));
    }, []);

    return (
        <div>
            <h2>Bài 2: Danh sách sinh viên</h2>
            <ul>
                {students.map(s => (
                    <li key={s.id}>
                        <Link to={`/bai2/${s.id}`}>{s.name}</Link> - {s.email}
                    </li>
                ))}
            </ul>
        </div>
    );
}
