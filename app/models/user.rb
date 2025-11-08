class User < ApplicationRecord
  has_secure_password
  has_many :shifts, dependent: :destroy

  validates :name, presence: true
  validates :email, presence: true, uniqueness: true
  validates :role, presence: true, inclusion: { in: %w[admin employee] }
end
