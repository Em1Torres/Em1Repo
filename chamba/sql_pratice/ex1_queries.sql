-- My queries

SET SQL_SAFE_UPDATES = 0; -- For updates without PK

-- Query 1
select * from students where age > 20;

-- Query 2
select s.name, s.gpa from students as s 
where career = 'ITC';

-- Query 3
select * from students as s
inner join student_skills as ss
on s.id = ss.student_id
where ss.skill = 'python';

-- Query 4 
select * from students as s
order by s.gpa desc
limit 3;

-- Query 5
update students 
set students.gpa = 80
where students.name = 'Pablo';

-- Query 6
update students
set students.age = students.age+1;

-- Query 7
set @luis_id = (select id from students where name='Luis');
INSERT INTO student_skills (student_id, skill) VALUES
	(@luis_id, 'docker');

-- Query 8
delete from students
where gpa < 80;

select count(*) from students;

