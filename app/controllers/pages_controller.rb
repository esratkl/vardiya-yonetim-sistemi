class PagesController < ActionController::Base
  skip_before_action :verify_authenticity_token
  layout false

  def index
    render file: Rails.root.join('public', 'index.html'), layout: false, content_type: 'text/html'
  end

  def test_dashboard
    render file: Rails.root.join('public', 'test-dashboard.html'), layout: false, content_type: 'text/html'
  end
end

