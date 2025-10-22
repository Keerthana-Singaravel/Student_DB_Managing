package Spring_Boot.Student_Management_System.dto;

import Spring_Boot.Student_Management_System.entity_modal.Student;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public class StudentDto {
    private Long id;

    @NotBlank(message="First name is required")
    @Pattern(regexp="^[A-Za-z]+$", message="First name must contain only Alphabets")
    private String firstname;

    @NotBlank(message="Last name is required")
    @Pattern(regexp="^[A-Za-z]+$", message="Last name must contain only Alphabets")
    private String lastname;

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String email;

    @NotBlank(message="Grade is required")
    @Pattern(regexp="^[A-F|O]+$", message="Grade must contain only Alphabets")
    private String grade;

    @Pattern(regexp="^[6789]\\d{9}$",message ="Number must contain 10 digits and start only with 6,7,8 or 9")
    private String number;

    public StudentDto() {

    }

    public StudentDto(Long id, String firstname, String lastname, String email, String grade, String number) {
        this.id = id;
        this.firstname = firstname;
        this.lastname = lastname;
        this.email = email;
        this.grade = grade;
        this.number = number;
    }

    public StudentDto(Student student) {
    }

    public String getLastname() {
        return lastname;
    }

    public void setLastname(String lastname) {
        this.lastname = lastname;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getFirstname() {
        return firstname;
    }

    public void setFirstname(String firstname) {
        this.firstname = firstname;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getGrade() {
        return grade;
    }

    public void setGrade(String grade) {
        this.grade = grade;
    }

    public String getNumber() {
        return number;
    }

    public void setNumber(String number) {
        this.number = number;
    }



}
