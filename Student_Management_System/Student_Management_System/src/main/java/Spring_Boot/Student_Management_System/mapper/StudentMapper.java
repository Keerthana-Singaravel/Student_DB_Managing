package Spring_Boot.Student_Management_System.mapper;

import Spring_Boot.Student_Management_System.dto.StudentDto;
import Spring_Boot.Student_Management_System.entity_modal.Student;

public class StudentMapper {

    public static StudentDto mapToStudentDto(Student student) {
        return new StudentDto(
                student.getId(),
                student. getFirstname(),
                student.getLastname(),
                student.getEmail(),
                student.getGrade(),
                student.getNumber()
        );
    }

    public static Student mapToStudent(StudentDto dto) {
        return new Student(
                dto.getId(),
                dto.getFirstname(),
                dto.getLastname(),
                dto.getEmail(),
                dto.getGrade(),
                dto.getNumber()
        );
    }
}
