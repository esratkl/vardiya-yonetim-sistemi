class ApplicationController < ActionController::API
  before_action :authorize_request, except: []

  SECRET_KEY = Rails.application.credentials.secret_key_base || ENV['SECRET_KEY_BASE'] || 'fallback_secret'

  def encode_token(payload, exp = 7.days.from_now)
    payload[:exp] = exp.to_i
    JWT.encode(payload, SECRET_KEY)
  end

  def decode_token(token)
    decoded = JWT.decode(token, SECRET_KEY)[0]
    HashWithIndifferentAccess.new(decoded)
  rescue
    nil
  end

  private

  def authorize_request
    header = request.headers['Authorization']
    header = header.split(' ').last if header.present?
    decoded = decode_token(header)
    if decoded
      @current_user = User.find_by(id: decoded[:user_id])
    end
    render json: { error: 'Unauthorized' }, status: :unauthorized unless @current_user
  end
end
