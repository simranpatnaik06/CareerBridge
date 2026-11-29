## SQL Basic Practice

-- ==========================================
-- 1. CREATE DATABASE
-- ==========================================

-- Q1. Create a database named College.

CREATE DATABASE College;

-- Q2. Select the College database.

USE College;


-- ==========================================
-- 2. CREATE TABLES
-- ==========================================

-- Q3. Create a Departments table.

CREATE TABLE Departments (
    department_id INT PRIMARY KEY,
    department_name VARCHAR(50),
    location VARCHAR(50)
);

-- Q4. Create an Employees table.

CREATE TABLE Employees (
    employee_id INT PRIMARY KEY,
    name VARCHAR(100),
    department_id INT,
    salary INT,
    FOREIGN KEY (department_id) REFERENCES Departments(department_id)
);

-- Q5. Create a Students table.

CREATE TABLE Students (
    student_id INT PRIMARY KEY,
    name VARCHAR(100),
    course VARCHAR(50),
    age INT
);


-- ==========================================
-- 3. INSERT RECORDS
-- ==========================================

-- Q6. Insert records into the Departments table.

INSERT INTO Departments VALUES
(1, 'HR', 'Delhi'),
(2, 'IT', 'Bengaluru'),
(3, 'Marketing', 'Mumbai'),
(4, 'Finance', 'Pune');

-- Q7. Insert records into the Employees table.

INSERT INTO Employees VALUES
(101, 'Riya', 1, 25000),
(102, 'Rahul', 2, 35000),
(103, 'Priya', 3, 28000),
(104, 'Aman', 2, 40000),
(105, 'Sneha', 4, 30000);

-- Q8. Insert records into the Students table.

INSERT INTO Students VALUES
(1, 'Ananya', 'BCA', 19),
(2, 'Rohit', 'BBA', 20),
(3, 'Sneha', 'BCA', 18),
(4, 'Arjun', 'BSc', 21),
(5, 'Priya', 'BCA', 20);


-- ==========================================
-- 4. SELECT
-- ==========================================

-- Q9. Display all records from the Employees table.

SELECT * FROM Employees;

-- Q10. Display all records from the Students table.

SELECT * FROM Students;

-- Q11. Display employee names and their salaries.

SELECT name, salary FROM Employees;

-- Q12. Display all records from the Departments table.

SELECT * FROM Departments;


-- ==========================================
-- 5. WHERE
-- ==========================================

-- Q13. Display employees whose salary is greater than 30000.

SELECT * FROM Employees
WHERE salary > 30000;

-- Q14. Display students studying BCA.

SELECT * FROM Students
WHERE course = 'BCA';

-- Q15. Display employees working in department 2.

SELECT * FROM Employees
WHERE department_id = 2;

-- Q16. Display students whose age is greater than 19.

SELECT * FROM Students
WHERE age > 19;


-- ==========================================
-- 6. ORDER BY
-- ==========================================

-- Q17. Display employees in ascending order of salary.

SELECT * FROM Employees
ORDER BY salary ASC;

-- Q18. Display employees in descending order of salary.

SELECT * FROM Employees
ORDER BY salary DESC;

-- Q19. Display students in alphabetical order of their names.

SELECT * FROM Students
ORDER BY name ASC;


-- ==========================================
-- 7. UPDATE
-- ==========================================

-- Q20. Update the salary of employee 101 to 30000.

UPDATE Employees
SET salary = 30000
WHERE employee_id = 101;

-- Q21. Change the course of student 2 to BCA.

UPDATE Students
SET course = 'BCA'
WHERE student_id = 2;

-- Q22. Change the location of the HR department to Kolkata.

UPDATE Departments
SET location = 'Kolkata'
WHERE department_id = 1;


-- ==========================================
-- 8. DELETE
-- ==========================================

-- Q23. Delete the student whose student_id is 5.

DELETE FROM Students
WHERE student_id = 5;

-- Q24. Delete the employee whose employee_id is 105.

DELETE FROM Employees
WHERE employee_id = 105;


-- ==========================================
-- 9. JOIN
-- ==========================================

-- Q25. Display employee names along with their department names.

SELECT Employees.name, Departments.department_name
FROM Employees
JOIN Departments
ON Employees.department_id = Departments.department_id;

-- Q26. Display employee names along with their department locations.

SELECT Employees.name, Departments.location
FROM Employees
JOIN Departments
ON Employees.department_id = Departments.department_id;

-- Q27. Display employees working in the IT department.

SELECT Employees.name, Departments.department_name
FROM Employees
JOIN Departments
ON Employees.department_id = Departments.department_id
WHERE Departments.department_name = 'IT';

-- Q28. Display employee names, department names and salaries.

SELECT Employees.name, Departments.department_name, Employees.salary
FROM Employees
JOIN Departments
ON Employees.department_id = Departments.department_id;

-- Q29. Display employees earning more than 30000 along with their department names.

SELECT Employees.name, Employees.salary, Departments.department_name
FROM Employees
JOIN Departments
ON Employees.department_id = Departments.department_id
WHERE Employees.salary > 30000;


