package Spring_Boot.Student_Management_System.repository;

import Spring_Boot.Student_Management_System.entity_modal.Student;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface StudentRepository extends JpaRepository<Student,Long> {

    Optional<Student> findByFirstname(String firstname);
    Optional<Student> findByEmail(String email);

    List<Student> findByFirstnameContainingIgnoreCase(String firstname);
}
