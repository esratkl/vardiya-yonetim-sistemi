class Shift < ApplicationRecord
  belongs_to :user

  validates :start_time, :end_time, presence: true
  validate :end_after_start

  def end_after_start
    return if end_time.blank? || start_time.blank?
    if end_time <= start_time
      errors.add(:end_time, "end_time must be after start_time")
    end
  end
end
