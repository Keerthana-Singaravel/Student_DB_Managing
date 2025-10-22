package Spring_Boot.Student_Management_System.service;

import Spring_Boot.Student_Management_System.dto.StudentDto;

import java.util.List;

public interface StudentService {

     StudentDto createStudent(StudentDto studentDto);

     List<StudentDto> getAllStudents();

     StudentDto getStudentById(Long studentId);

     StudentDto updateStudent(Long studentId, StudentDto studentDetails);

     void deleteStudent(Long studentId);



}
