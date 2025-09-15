import axios from "axios";
import { useEffect } from "react";

// Định nghĩa type cho student
type Student = {
  id: number;
  student_name: string;
  email: string;
  address: string;
  phone: string;
  status: boolean;
  created_at: string;
};

async function createStudent(student: Student) {
  try {
    const res = await axios.post("http://localhost:8080/student", student);
    console.log("Kết quả trả về từ server:", res.data);
    return res.data; // trả về data nếu muốn dùng tiếp
  } catch (error) {
    console.error("Lỗi khi thêm sinh viên:", error);
    return null;
  }
}

export default ion AddStudent() {
  useEffect(() => {
    // Tạo object student
    const newStudent = {
      id: 6,
      student_name: "hẹ hẹ hẹ",
      email: "hehehe@gmail.com",
      address: "Hà Nội",
      phone: "0123456789",
      status: true,
      created_at: new Date().toISOString(),
    };

    createStudent(newStudent);
  }, []);

  return <div style={{ padding: "20px" }}>Đang thêm sinh viên...</div>;
}