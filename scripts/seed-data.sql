-- Insert sample categories
INSERT INTO categories (name, description) VALUES
('Công nghệ', 'Sách về lập trình, công nghệ thông tin'),
('Kinh doanh', 'Sách về quản trị, kinh doanh, marketing'),
('Tâm lý', 'Sách về tâm lý học, phát triển bản thân'),
('Lịch sử', 'Sách về lịch sử, văn hóa'),
('Khoa học', 'Sách về khoa học tự nhiên, toán học'),
('Văn học', 'Tiểu thuyết, thơ ca, văn học')
ON CONFLICT (name) DO NOTHING;

-- Insert sample users
INSERT INTO users (name, email, password_hash, student_id, phone, role) VALUES
('Nguyễn Văn Nam', 'demo@email.com', '$2b$10$hash_for_123456', 'SV001', '0123456789', 'student'),
('Trần Thị Lan', 'lan.tran@email.com', '$2b$10$hash_for_password', 'SV002', '0987654321', 'student'),
('Admin User', 'admin@email.com', '$2b$10$hash_for_admin123', 'ADMIN001', '0111222333', 'admin'),
('Lê Văn Hùng', 'hung.le@email.com', '$2b$10$hash_for_password', 'SV003', '0333444555', 'student'),
('Phạm Thị Mai', 'mai.pham@email.com', '$2b$10$hash_for_password', 'SV004', '0555666777', 'student')
ON CONFLICT (email) DO NOTHING;

-- Insert sample books
INSERT INTO books (title, author, category, isbn, description, published_year, pages, publisher, total_copies, available_copies, image_url) VALUES
('Lập trình JavaScript hiện đại', 'Nguyễn Văn A', 'Công nghệ', '978-0123456789', 'Hướng dẫn toàn diện về JavaScript ES6+ và các framework hiện đại. Cuốn sách này sẽ giúp bạn nắm vững các khái niệm cơ bản và nâng cao của JavaScript.', 2023, 450, 'NXB Công nghệ', 5, 3, '/placeholder.svg?height=400&width=300&text=JS+Book'),

('Thiết kế hệ thống phần mềm', 'Trần Thị B', 'Công nghệ', '978-0987654321', 'Các nguyên tắc và mẫu thiết kế trong phát triển phần mềm. Tìm hiểu về kiến trúc hệ thống, design patterns và best practices.', 2022, 380, 'NXB Khoa học', 3, 1, '/placeholder.svg?height=400&width=300&text=System+Design'),

('Tâm lý học ứng dụng', 'Lê Văn C', 'Tâm lý', '978-0456789123', 'Ứng dụng tâm lý học trong cuộc sống và công việc. Hiểu rõ hơn về bản thân và cách giao tiếp hiệu quả với người khác.', 2021, 320, 'NXB Tâm lý', 2, 0, '/placeholder.svg?height=400&width=300&text=Psychology'),

('Quản trị kinh doanh hiện đại', 'Phạm Thị D', 'Kinh doanh', '978-0789123456', 'Các chiến lược và phương pháp quản trị doanh nghiệp trong thời đại số. Từ lãnh đạo đến marketing và tài chính.', 2023, 520, 'NXB Kinh tế', 4, 2, '/placeholder.svg?height=400&width=300&text=Business'),

('Lịch sử Việt Nam', 'Hoàng Văn E', 'Lịch sử', '978-0321654987', 'Tổng quan lịch sử dân tộc Việt Nam qua các thời kỳ. Từ thời tiền sử đến hiện đại, với những sự kiện và nhân vật quan trọng.', 2022, 680, 'NXB Lịch sử', 6, 4, '/placeholder.svg?height=400&width=300&text=History'),

('Toán học cao cấp', 'Nguyễn Thị F', 'Khoa học', '978-0654321987', 'Giáo trình toán học cao cấp dành cho sinh viên kỹ thuật. Bao gồm giải tích, đại số tuyến tính và xác suất thống kê.', 2023, 600, 'NXB Giáo dục', 8, 6, '/placeholder.svg?height=400&width=300&text=Math'),

('Truyện Kiều', 'Nguyễn Du', 'Văn học', '978-0147258369', 'Tác phẩm kinh điển của văn học Việt Nam. Câu chuyện về số phận của Thúy Kiều qua những thăng trầm cuộc đời.', 1820, 250, 'NXB Văn học', 10, 8, '/placeholder.svg?height=400&width=300&text=Truyen+Kieu'),

('Marketing số', 'Lê Thị G', 'Kinh doanh', '978-0258147369', 'Hướng dẫn marketing trong thời đại số. Từ SEO, social media marketing đến email marketing và analytics.', 2023, 400, 'NXB Kinh tế', 3, 2, '/placeholder.svg?height=400&width=300&text=Digital+Marketing')

ON CONFLICT (isbn) DO NOTHING;

-- Insert sample borrow records
INSERT INTO borrow_records (user_id, book_id, borrow_date, due_date, return_date, status, renew_count, notes) VALUES
(1, 1, '2024-01-15', '2024-01-29', NULL, 'borrowed', 0, 'Mượn để học JavaScript'),
(1, 4, '2024-01-10', '2024-01-24', NULL, 'overdue', 1, 'Cần thêm thời gian nghiên cứu'),
(2, 2, '2023-12-01', '2023-12-15', '2023-12-15', 'returned', 0, 'Đã hoàn thành việc đọc'),
(2, 5, '2023-11-15', '2023-11-29', '2023-11-28', 'returned', 0, 'Sách rất hay và bổ ích'),
(3, 6, '2024-01-20', '2024-02-03', NULL, 'borrowed', 0, 'Dùng cho nghiên cứu'),
(4, 7, '2024-01-18', '2024-02-01', NULL, 'borrowed', 0, 'Đọc văn học cổ điển'),
(5, 8, '2024-01-22', '2024-02-05', NULL, 'pending', 0, 'Chờ duyệt yêu cầu mượn')
ON CONFLICT DO NOTHING;

-- Update available copies based on current borrows
UPDATE books SET available_copies = total_copies - (
    SELECT COUNT(*) FROM borrow_records 
    WHERE book_id = books.id AND status IN ('borrowed', 'overdue')
);
