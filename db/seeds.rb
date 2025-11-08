# Test user for Cypress tests
test_user = User.find_or_create_by!(email: "test@example.com") do |user|
  user.name = "Test User"
  user.password = "123456"
  user.password_confirmation = "123456"
  user.role = "employee"
end

# admin
User.find_or_create_by!(email: "admin@example.com") do |user|
  user.name = "Admin"
  user.password = "password"
  user.password_confirmation = "password"
  user.role = "admin"
end

# çalışan
u = User.find_or_create_by!(email: "ali@example.com") do |user|
  user.name = "Ali Veli"
  user.password = "password"
  user.password_confirmation = "password"
  user.role = "employee"
end

# Create sample shifts for ali if they don't exist
if u.shifts.count == 0
  u.shifts.create!(start_time: 2.days.from_now.change({ hour: 9, min: 0 }), end_time: 2.days.from_now.change({ hour: 17, min: 0 }))
  u.shifts.create!(start_time: 3.days.from_now.change({ hour: 9, min: 0 }), end_time: 3.days.from_now.change({ hour: 17, min: 0 }))
end
