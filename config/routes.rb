Rails.application.routes.draw do
  # Static pages - Cypress test dashboard
  get '/test-dashboard', to: 'pages#test_dashboard'
  get '/app', to: 'pages#index'  # Frontend uygulaması için ayrı route
  get '/test-results.json', to: proc { |env|
    file_path = Rails.root.join('public', 'test-results.json')
    if File.exist?(file_path)
      [200, { 'Content-Type' => 'application/json' }, [File.read(file_path)]]
    else
      [200, { 'Content-Type' => 'application/json' }, ['{"total":0,"passed":0,"failed":0,"running":0,"tests":[]}']]
    end
  }
  
  # API endpoints
  post '/login', to: 'sessions#create'
  get '/health', to: proc { [200, {}, ['OK']] }  # basit health check endpoint

  resources :users do
    resources :shifts
  end
end
