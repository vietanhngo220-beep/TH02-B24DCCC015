import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

interface Student {
    id: number;
    name: string;
    email: string;
    phone: string;
    website: string;
}

export default function StudentDetail() {
    const { id } = useParams();
    const [student, setStudent] = useState<Student | null>(null);

    useEffect(() => {
        axios
            .get(`https://jsonplaceholder.typicode.com/users/${id}`)
            .then(res => setStudent(res.data))
            .catch(() => alert("Không tìm thấy sinh viên"));
    }, [id]);

    if (!student) return <p>Đang tải...</p>;

    return (
        <div>
            <h2>Chi tiết sinh viên</h2>
            <p><b>Họ tên:</b> {student.name}</p>
            <p><b>Email:</b> {student.email}</p>
            <p><b>Điện thoại:</b> {student.phone}</p>
            <p><b>Website:</b> {student.website}</p>
        </div>
    );
}
