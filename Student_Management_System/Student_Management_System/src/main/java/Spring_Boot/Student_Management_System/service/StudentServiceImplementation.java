//package Spring_Boot.Student_Management_System.service;
//
//import Spring_Boot.Student_Management_System.controller.StudentController;
//import Spring_Boot.Student_Management_System.dto.StudentDto;
//import Spring_Boot.Student_Management_System.entity_modal.Student;
//import Spring_Boot.Student_Management_System.mapper.StudentMapper;
//import Spring_Boot.Student_Management_System.repository.StudentRepository;
//import lombok.AllArgsConstructor;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.stereotype.Service;
//import java.util.List;
//import java.util.stream.Collectors;
//
//@Service
//@AllArgsConstructor
//public class StudentServiceImplementation implements StudentService{
//
//
//    @Autowired
//    private StudentRepository studentRepository;
//
//    @Override
//    public List<StudentDto> getAllStudents() {
//        List<Student> students = studentRepository.findAll();
//        List<StudentDto> StudentDtos = students.stream().map((student) -> StudentMapper.mapToStudentDto(student)).collect(Collectors.toList());
//        return StudentDtos;
//    }
//
//    @Override
//    public StudentDto createStudent(StudentDto studentDto) {
//        Student student = new Student();
//        student.setFirstname(studentDto.getFirstname());
//        student.setLastname(studentDto.getLastname());
//        student.setEmail(studentDto.getEmail());
//        student.setGrade(studentDto.getGrade());
//        student.setNumber(studentDto.getNumber());
//
//        // Save entity
//        Student savedStudent = studentRepository.save(student);
//
//        // Convert Entity → DTO
//        StudentDto savedDto = new StudentDto();
//        savedDto.setId(savedStudent.getId());
//        savedDto.setFirstname(savedStudent.getFirstname());
//        savedDto.setLastname(savedStudent.getLastname());
//        savedDto.setEmail(savedStudent.getEmail());
//        savedDto.setGrade(savedStudent.getGrade());
//        savedDto.setNumber(savedStudent.getNumber());
//
//        return savedDto;
//    }
//
//    @Override
//    public StudentDto getStudentById(Long studentId) {
//        Student student = studentRepository.findById(studentId).orElseThrow(() ->
//                        new StudentController.ResourceNotFoundException("Employee not exist with id: " + studentId));
//        StudentDto studentDto = StudentMapper.mapToStudentDto(student);
//        return studentDto;
//    }
//
//
//    @Override
//    public StudentDto updateStudent(Long id, StudentDto studentDto) {
//        Student student = studentRepository.findById(id)
//                .orElseThrow(() -> new RuntimeException("Student not found"));
//
//        student.setFirstname(studentDto.getFirstname());
//        student.setLastname(studentDto.getLastname());
//        student.setEmail(studentDto.getEmail());
//        student.setGrade(studentDto.getGrade());
//        student.setNumber(studentDto.getNumber());
//
//        Student updatedStudent = studentRepository.save(student);
//
//        StudentDto updatedDto = new StudentDto();
//        updatedDto.setId(updatedStudent.getId());
//        updatedDto.setFirstname(updatedStudent.getFirstname());
//        updatedDto.setLastname(updatedStudent.getLastname());
//        updatedDto.setEmail(updatedStudent.getEmail());
//        updatedDto.setGrade(updatedStudent.getGrade());
//        updatedDto.setNumber(updatedStudent.getNumber());
//
//        return updatedDto;
//    }
//
//
//    public StudentDto getStudentByEmail(String email, StudentDto studentDto) {
//        Student student = studentRepository.findByEmail(email)
//                .orElseThrow(() -> new RuntimeException("Student not found with email: " + email));
//
//        student.setFirstname(studentDto.getFirstname());
//        student.setLastname(studentDto.getLastname());
//        student.setEmail(studentDto.getEmail());
//        student.setGrade(studentDto.getGrade());
//        student.setNumber(studentDto.getNumber());
//
//        Student updatedStudent = studentRepository.save(student);
//        return StudentMapper.mapToStudentDto(updatedStudent);
//    }
//
//
//    @Override
//    public void deleteStudent(Long studentId) {
//
//        Student existingStudent = studentRepository.findById(studentId)
//                .orElseThrow(() ->
//                        new StudentController.ResourceNotFoundException("Employee not exist with id: " + studentId));
//
//        studentRepository.deleteById(studentId);
//    }
//
//
//}
//
//
//
//
//


package Spring_Boot.Student_Management_System.service;

import Spring_Boot.Student_Management_System.controller.StudentController;
import Spring_Boot.Student_Management_System.dto.StudentDto;
import Spring_Boot.Student_Management_System.entity_modal.Student;
import Spring_Boot.Student_Management_System.mapper.StudentMapper;
import Spring_Boot.Student_Management_System.repository.StudentRepository;
import lombok.AllArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@AllArgsConstructor
public class StudentServiceImplementation implements StudentService {

    @Autowired
    private StudentRepository studentRepository;

    @Override
    public List<StudentDto> getAllStudents() {
        List<Student> students = studentRepository.findAll();
        return students.stream()
                .map(StudentMapper::mapToStudentDto)
                .collect(Collectors.toList());
    }

    @Override
    public StudentDto createStudent(StudentDto studentDto) {
        Student student = new Student();
        student.setFirstname(studentDto.getFirstname());
        student.setLastname(studentDto.getLastname());
        student.setEmail(studentDto.getEmail());
        student.setGrade(studentDto.getGrade());
        student.setNumber(studentDto.getNumber());

        Student savedStudent = studentRepository.save(student);
        return StudentMapper.mapToStudentDto(savedStudent);
    }

    @Override
    public StudentDto getStudentById(Long studentId) {
        Student student = studentRepository.findById(studentId).orElseThrow(() ->
                new StudentController.ResourceNotFoundException("Student not found with id: " + studentId));
        return StudentMapper.mapToStudentDto(student);
    }



    @Override
    public StudentDto updateStudent(Long id, StudentDto studentDto) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Student not found with id: " + id));

        student.setFirstname(studentDto.getFirstname());
        student.setLastname(studentDto.getLastname());
        student.setEmail(studentDto.getEmail());
        student.setGrade(studentDto.getGrade());
        student.setNumber(studentDto.getNumber());

        Student updatedStudent = studentRepository.save(student);
        return StudentMapper.mapToStudentDto(updatedStudent);
    }


    @Override
    public void deleteStudent(Long studentId) {
        Student existingStudent = studentRepository.findById(studentId)
                .orElseThrow(() ->
                        new StudentController.ResourceNotFoundException("Student not found with id: " + studentId));
        studentRepository.deleteById(studentId);
    }




//    @Override
    public List<StudentDto> getStudentsByFirstname(String firstname) {
        List<Student> students = studentRepository.findByFirstnameContainingIgnoreCase(firstname);
        List<StudentDto> studentDtos = new ArrayList<>();
        for (Student student : students) {
            StudentDto dto = new StudentDto();
            dto.setId(student.getId());
            dto.setFirstname(student.getFirstname());
            dto.setLastname(student.getLastname());
            dto.setEmail(student.getEmail());
            dto.setGrade(student.getGrade());
            dto.setNumber(student.getNumber());
            studentDtos.add(dto);
        }

        return studentDtos;
    }


//    @Override
//    public StudentDto updateStudentByFirstname(String firstname, StudentDto studentDto) {
//        // Find student by firstname
//        Student student = studentRepository.findByFirstname(firstname)
//                .orElseThrow(() -> new RuntimeException("Student not found with firstname: " + firstname));
//
//        // Check email uniqueness if email is being updated
//        if (studentDto.getEmail() != null && !studentDto.getEmail().equals(student.getEmail())) {
//            Optional<Student> existingEmail = studentRepository.findByEmail(studentDto.getEmail());
//            if (existingEmail.isPresent()) {
//                throw new RuntimeException("Email already exists for another student");
//            }
//            student.setEmail(studentDto.getEmail());
//        }
//
//        // Update other fields if provided
//        if (studentDto.getLastname() != null) {
//            student.setLastname(studentDto.getLastname());
//        }
//        if (studentDto.getNumber() != null) {
//            student.setNumber(studentDto.getNumber());
//        }
//
//        // Save changes
//        studentRepository.save(student);
//
//        return new StudentDto(student); // Convert entity back to DTO
//    }



}

