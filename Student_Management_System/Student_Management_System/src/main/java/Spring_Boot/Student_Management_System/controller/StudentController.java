package Spring_Boot.Student_Management_System.controller;

import Spring_Boot.Student_Management_System.dto.StudentDto;
import Spring_Boot.Student_Management_System.entity_modal.Student;
import Spring_Boot.Student_Management_System.repository.StudentRepository;
import Spring_Boot.Student_Management_System.service.StudentService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "*")
public class StudentController {

    private final StudentService studentService;
    private  StudentRepository studentRepository;

    public StudentController(StudentService studentService, StudentRepository studentRepository) {
        this.studentService = studentService;
        this.studentRepository = studentRepository;
    }


    @GetMapping
    public ResponseEntity<List<StudentDto>> getAllStudents() {
        List<StudentDto> students = studentService.getAllStudents();
        return ResponseEntity.ok(students);
    }


    @GetMapping("{id:[0-9]+}")
    public ResponseEntity<StudentDto> getStudentById(@PathVariable("id") Long studentId) {
        StudentDto student = studentService.getStudentById(studentId);
        if (student == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(student);
    }


    @GetMapping("/search")
    public ResponseEntity<List<Student>> searchByFirstname(@RequestParam String firstname) {
        List<Student> students = studentRepository.findByFirstnameContainingIgnoreCase(firstname);
        return ResponseEntity.ok(students);
    }




    @PostMapping
    public ResponseEntity<StudentDto> createStudent(@Valid @RequestBody StudentDto studentDto) {
        StudentDto savedStudent = studentService.createStudent(studentDto);
        return new ResponseEntity<>(savedStudent, HttpStatus.CREATED);
    }



    @PutMapping("/{id:[0-9]+}")
    public ResponseEntity<Student> updateStudentById(@PathVariable Long id,
                                                     @RequestBody Student studentDetails) {
        Optional<Student> optionalStudent = studentRepository.findById(id);
        if (!optionalStudent.isPresent()) {
            return ResponseEntity.notFound().build();
        }

        Student student = optionalStudent.get();
        student.setFirstname(studentDetails.getFirstname());
        student.setLastname(studentDetails.getLastname());
        student.setEmail(studentDetails.getEmail());
        student.setGrade(studentDetails.getGrade());
        student.setNumber(studentDetails.getNumber());

        Student updatedStudent = studentRepository.save(student);
        return ResponseEntity.ok(updatedStudent);
    }




    @PutMapping("/update-by-firstname/{firstname}")
    public ResponseEntity<Student> updateStudentByFirstname(@PathVariable String firstname,
                                                            @RequestBody Student studentDetails) {
        List<Student> students = studentRepository.findByFirstnameContainingIgnoreCase(firstname);

        if (students.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        Student student = students.get(0); // first match
        student.setLastname(studentDetails.getLastname());
        student.setEmail(studentDetails.getEmail());
        student.setGrade(studentDetails.getGrade());
        student.setNumber(studentDetails.getNumber());

        Student updatedStudent = studentRepository.save(student);
        return ResponseEntity.ok(updatedStudent);
    }



    @DeleteMapping("/{id:[0-9]+}")
    public ResponseEntity<String> deleteStudent(@PathVariable("id") Long studentId) {
        studentService.deleteStudent(studentId);
        return ResponseEntity.ok("Student deleted successfully!");
    }



    @ResponseStatus(value = HttpStatus.NOT_FOUND)
    public static class ResourceNotFoundException extends RuntimeException {
        public ResourceNotFoundException(String message) {
            super(message);
        }
    }
}
