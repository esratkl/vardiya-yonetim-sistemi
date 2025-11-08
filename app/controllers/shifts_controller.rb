class ShiftsController < ApplicationController
  before_action :set_user

  def index
    shifts = @user.shifts.order(:start_time)
    render json: shifts
  end

  def show
    shift = @user.shifts.find(params[:id])
    render json: shift
  end

  def create
    shift = @user.shifts.new(shift_params)
    if shift.save
      render json: shift, status: :created
    else
      render json: { errors: shift.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def update
    shift = @user.shifts.find(params[:id])
    if shift.update(shift_params)
      render json: shift, status: :ok
    else
      render json: { errors: shift.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def destroy
    shift = @user.shifts.find(params[:id])
    shift.destroy
    head :no_content
  end

  private

  def set_user
    # Use current_user from token if available, otherwise fall back to params
    @user = @current_user || User.find(params[:user_id])
  end

  def shift_params
    params.require(:shift).permit(:start_time, :end_time)
  end
end
