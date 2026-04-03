create database if not exists lms_db;
use lms_db;

create table if not exists roles(
	id int auto_increment primary key,
    name varchar(50) not null
);

create table if not exists departments(
	id int auto_increment primary key,
    name varchar(100) not null
    );
    
create table if not exists users(
	id int auto_increment primary key,
    email varchar(100) unique not null,
    password varchar(255) not null,
    full_name varchar(100) not null,
    role_id int,
    departments_id int,
    foreign key (role_id) references roles(id),
    foreign key (departments_id) references departments(id)
);

insert into roles(name) values
('Employee'),
('Trainer'),
('Manager');

insert into departments (name) values
('Phòng IT'),
('Phòng HR');

INSERT INTO users (email, password, full_name, role_id, departments_id) 
VALUES ('long@gmail.com', '123456', 'Cao Thành Long', 1, 1);

INSERT INTO users (email, password, full_name, role_id, departments_id) 
VALUES ('nhanvien@congty.com', '$2y$10$TKh8H1.PfQx37YgCzwiKb.KjNyWgaHb9cbcoQgdIVFlYg7B77UdFm', 'Nguyễn Văn A', 1, 1);