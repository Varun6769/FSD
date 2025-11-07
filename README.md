# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)













<!-- 

/* Auth.css
.auth-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #2E8B57 0%, #3CB371 100%);
  padding: 20px;
}

.auth-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  padding: 2.5rem;
  width: 100%;
  max-width: 420px;
  text-align: center;
}

.auth-title {
  color: #2E8B57;
  margin-bottom: 1.8rem;
  font-size: 2rem;
  font-weight: 700;
  position: relative;
  padding-bottom: 10px;
}

.auth-title::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 60px;
  height: 4px;
  background-color: #ffd400;
  border-radius: 2px;
}

.input-group {
  margin-bottom: 1.2rem;
  position: relative;
}

.auth-input {
  width: 100%;
  padding: 14px 16px;
  border: 2px solid #e1e5e9;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background-color: #f8f9fa;
}

.auth-input:focus {
  outline: none;
  border-color: #2E8B57;
  background-color: white;
  box-shadow: 0 0 0 3px rgba(46, 139, 87, 0.1);
}

.auth-input:hover {
  border-color: #3CB371;
}

.auth-btn {
  width: 100%;
  background: #2E8B57;
  color: white;
  border: none;
  padding: 14px;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 0.8rem;
}

.auth-btn:hover {
  background: #ffd400;
  color: #111;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(255, 212, 0, 0.3);
}

.auth-link-text {
  margin-top: 1.8rem;
  color: #666;
  font-size: 1rem;
}

.auth-link {
  color: #2E8B57;
  text-decoration: none;
  font-weight: 600;
  position: relative;
  transition: all 0.3s ease;
}

.auth-link::after {
  content: "";
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 2px;
  background-color: #ffd400;
  transition: width 0.3s ease;
}

.auth-link:hover {
  color: #ffd400;
}

.auth-link:hover::after {
  width: 100%;
}

/* Focus states for accessibility */
.auth-input:focus,
.auth-btn:focus,
.auth-link:focus {
  outline: 2px solid #ffd400;
  outline-offset: 2px;
}

/* Responsive adjustments */
@media (max-width: 480px) {
  .auth-card {
    padding: 2rem 1.5rem;
  }
  
  .auth-title {
    font-size: 1.7rem;
  }
  
  .auth-input {
    padding: 12px 14px;
  }
  
  .auth-btn {
    padding: 12px;
    font-size: 1rem;
  }
}


/* Auth.css - Updated for Customer Login Design */
.auth-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #2E8B57 0%, #3CB371 100%);
  padding: 20px;
}

.auth-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  padding: 2.5rem;
  width: 100%;
  max-width: 450px;
}

.auth-header {
  text-align: center;
  margin-bottom: 2rem;
}

.auth-title {
  color: #2E8B57;
  margin-bottom: 0.5rem;
  font-size: 2rem;
  font-weight: 700;
}

.auth-subtitle {
  color: #666;
  font-size: 1rem;
  margin: 0;
}

.form-section {
  margin-bottom: 1.8rem;
}

.form-section-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: #333;
  margin: 0 0 0.8rem 0;
  display: flex;
  align-items: center;
}

.form-section-title::before {
  content: "#";
  margin-right: 8px;
  color: #2E8B57;
  font-weight: bold;
}

.input-group {
  margin-bottom: 1rem;
  position: relative;
}

.auth-input {
  width: 100%;
  padding: 14px 16px;
  border: 2px solid #e1e5e9;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background-color: #f8f9fa;
}

.auth-input:focus {
  outline: none;
  border-color: #2E8B57;
  background-color: white;
  box-shadow: 0 0 0 3px rgba(46, 139, 87, 0.1);
}

.auth-input:hover {
  border-color: #3CB371;
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 0.8rem;
  font-size: 0.9rem;
}

.checkbox-container {
  display: flex;
  align-items: center;
  cursor: pointer;
  color: #555;
}

.checkbox-container input {
  position: absolute;
  opacity: 0;
  cursor: pointer;
}

.checkmark {
  height: 18px;
  width: 18px;
  background-color: #fff;
  border: 2px solid #ddd;
  border-radius: 4px;
  margin-right: 8px;
  position: relative;
  transition: all 0.3s ease;
}

.checkbox-container input:checked ~ .checkmark {
  background-color: #2E8B57;
  border-color: #2E8B57;
}

.checkmark:after {
  content: "";
  position: absolute;
  display: none;
}

.checkbox-container input:checked ~ .checkmark:after {
  display: block;
  left: 5px;
  top: 2px;
  width: 4px;
  height: 8px;
  border: solid white;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

.forgot-password {
  color: #2E8B57;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
}

.forgot-password:hover {
  color: #ffd400;
  text-decoration: underline;
}

.auth-btn {
  width: 100%;
  background: #2E8B57;
  color: white;
  border: none;
  padding: 14px;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 1.5rem;
}

.auth-btn:hover {
  background: #ffd400;
  color: #111;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(255, 212, 0, 0.3);
}

.divider {
  display: flex;
  align-items: center;
  text-align: center;
  margin: 1.8rem 0;
  color: #777;
  font-size: 0.9rem;
  font-weight: 500;
}

.divider::before,
.divider::after {
  content: '';
  flex: 1;
  border-bottom: 1px solid #ddd;
}

.divider::before {
  margin-right: 10px;
}

.divider::after {
  margin-left: 10px;
}

.social-login {
  display: flex;
  gap: 15px;
  margin-bottom: 1.8rem;
}

.social-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: white;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.social-btn:hover {
  background-color: #f5f5f5;
  transform: translateY(-2px);
}

.social-icon {
  margin-right: 8px;
  font-weight: bold;
}

.social-btn.google .social-icon {
  color: #DB4437;
}

.social-btn.facebook .social-icon {
  color: #4267B2;
}

.auth-link-text {
  text-align: center;
  color: #666;
  font-size: 0.9rem;
  margin: 0;
}

.auth-link {
  color: #2E8B57;
  font-weight: 600;
  text-decoration: none;
  transition: color 0.3s ease;
}

.auth-link:hover {
  color: #ffd400;
  text-decoration: underline;
}

/* Focus states for accessibility */
.auth-input:focus,
.auth-btn:focus,
.auth-link:focus,
.social-btn:focus {
  outline: 2px solid #ffd400;
  outline-offset: 2px;
}

/* Responsive adjustments */
@media (max-width: 480px) {
  .auth-card {
    padding: 2rem 1.5rem;
  }
  
  .auth-title {
    font-size: 1.7rem;
  }
  
  .auth-input {
    padding: 12px 14px;
  }
  
  .auth-btn {
    padding: 12px;
    font-size: 1rem;
  }
  
  .social-login {
    flex-direction: column;
  }
  
  .form-options {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  
  .forgot-password {
    margin-left: 26px;
  }
}

/* Auth.css */
.auth-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #2E8B57 0%, #3CB371 100%);
  padding: 20px;
}

.auth-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  padding: 2.5rem;
  width: 100%;
  max-width: 450px;
}

.auth-header {
  text-align: center;
  margin-bottom: 2rem;
}

.auth-title {
  color: #2E8B57;
  margin-bottom: 0.5rem;
  font-size: 2rem;
  font-weight: 700;
}

.auth-subtitle {
  color: #666;
  font-size: 1rem;
  margin: 0;
}

.form-section {
  margin-bottom: 1.8rem;
}

.form-section-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: #333;
  margin: 0 0 0.8rem 0;
}

.input-group {
  margin-bottom: 1rem;
  position: relative;
}

.auth-input {
  width: 100%;
  padding: 14px 16px;
  border: 2px solid #e1e5e9;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background-color: #f8f9fa;
}

.auth-input:focus {
  outline: none;
  border-color: #2E8B57;
  background-color: white;
  box-shadow: 0 0 0 3px rgba(46, 139, 87, 0.1);
}

.auth-input:hover {
  border-color: #3CB371;
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 0.8rem;
  font-size: 0.9rem;
}

.checkbox-container {
  display: flex;
  align-items: center;
  cursor: pointer;
  color: #555;
}

.checkbox-container input {
  position: absolute;
  opacity: 0;
  cursor: pointer;
}

.checkmark {
  height: 18px;
  width: 18px;
  background-color: #fff;
  border: 2px solid #ddd;
  border-radius: 4px;
  margin-right: 8px;
  position: relative;
  transition: all 0.3s ease;
}

.checkbox-container input:checked ~ .checkmark {
  background-color: #2E8B57;
  border-color: #2E8B57;
}

.checkmark:after {
  content: "";
  position: absolute;
  display: none;
}

.checkbox-container input:checked ~ .checkmark:after {
  display: block;
  left: 5px;
  top: 2px;
  width: 4px;
  height: 8px;
  border: solid white;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

.forgot-password {
  color: #2E8B57;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
}

.forgot-password:hover {
  color: #ffd400;
  text-decoration: underline;
}

.auth-btn {
  width: 100%;
  background: #2E8B57;
  color: white;
  border: none;
  padding: 14px;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 1.5rem;
}

.auth-btn:hover {
  background: #ffd400;
  color: #111;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(255, 212, 0, 0.3);
}

.divider {
  display: flex;
  align-items: center;
  text-align: center;
  margin: 1.8rem 0;
  color: #777;
  font-size: 0.9rem;
  font-weight: 500;
}

.divider::before,
.divider::after {
  content: '';
  flex: 1;
  border-bottom: 1px solid #ddd;
}

.divider::before {
  margin-right: 10px;
}

.divider::after {
  margin-left: 10px;
}

.social-login {
  display: flex;
  gap: 15px;
  margin-bottom: 1.8rem;
}

.social-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px 12px 12px 40px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: white;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
}

.social-btn:hover {
  background-color: #f5f5f5;
  transform: translateY(-2px);
}

.social-btn.google {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' width='18' height='18'%3E%3Cpath fill='%234285F4' d='M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z'/%3E%3Cpath fill='%2334A853' d='M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z'/%3E%3Cpath fill='%23FBBC05' d='M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z'/%3E%3Cpath fill='%23EA4335' d='M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 极速加速器 2.84c.87-2.6 3.3-4.53 6.16-4.53z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: 15px center;
  background-size: 18px 18px;
}

.social-btn.facebook {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' width='18' height='18'%3E%3Cpath fill='%234267B2' d='M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.极速加速器 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z'/%3E极速加速器%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: 15px center;
  background-size: 18px 18px;
}

.auth-link-text {
  text-align: center;
  color: #666;
  font-size: 0.9rem;
  margin: 0;
}

.auth-link {
  color: #2E8B57;
  font-weight: 600;
  text-decoration: none;
  transition: color 极速加速器 0.3s ease;
}

.auth-link:hover {
  color: #ffd400;
  text-decoration: underline;
}

/* Focus states for accessibility */
.auth-input:focus,
.auth-btn:focus,
.auth-link:focus,
.social-btn:focus {
  outline: 2px solid #ffd400;
  outline-offset: 2px;
}

/* Responsive adjustments */
@media (max-width: 480px) {
  .auth-card {
    padding: 2rem 1.5rem;
  }
  
  .auth-title {
    font-size: 1.7rem;
  }
  
  .auth-input {
    padding: 12px 14px;
  }
  
  .auth-btn {
    padding: 12px;
    font-size: 1rem;
  }
  
  .social-login {
    flex-direction: column;
  }
  
  .form-options {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  
  .forgot-password {
    margin-left: 26px;
  }
  
  .social-btn {
    padding: 12px 12px 12px 40px;
    background-position: 15px center;
  }
}  -->



<!-- https://tse1.mm.bing.net/th/id/OIP.3iq03NA4hJVJAuqE_0wefgHaFc?pid=Api&rs=1&c=1&qlt=95&w=147&h=108 -->

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

html, body {
  height: 100%;
  overflow: hidden;
}

.signup-page {
  height: 100vh;
  display: flex;
  background-color: #f8f9fa;
  overflow: hidden;
}

.signup-container {
  display: flex;
  width: 100%;
  height: 100vh;
  overflow: hidden;
}

.signup-left {
  flex: 1;
  display: flex;
  position: relative;
  overflow: hidden;
}

.image-container {
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.signup-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.signup-right {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #ffffff;
  overflow: hidden;
}

.signup-form-container {
  width: 100%;
  max-width: 400px;
  padding: 0 30px;
}

.auth-card {
  background: white;
  padding: 2rem;
  width: 100%;
}

.auth-header {
  text-align: center;
  margin-bottom: 1.5rem;
}

.auth-title {
  color: #2E8B57;
  margin-bottom: 0.5rem;
  font-size: 1.8rem;
  font-weight: 700;
}

.auth-subtitle {
  color: #666;
  font-size: 0.9rem;
  margin: 0;
}

.form-section {
  margin-bottom: 1.5rem;
}

.form-section-title {
  font-size: 0.95rem;
  font-weight: 600;
  color: #333;
  margin: 0 0 0.5rem 0;
  display: flex;
  align-items: center;
}

.form-section-title::before {
  content: "#";
  margin-right: 5px;
  color: #2E8B57;
  font-weight: bold;
}

.input-group {
  margin-bottom: 1rem;
  position: relative;
}

.auth-input {
  width: 100%;
  padding: 12px 15px;
  border: 2px solid #e1e5e9;
  border-radius: 5px;
  font-size: 0.95rem;
  transition: all 0.3s ease;
  background-color: #f8f9fa;
}

.auth-input:focus {
  outline: none;
  border-color: #2E8B57;
  background-color: white;
  box-shadow: 0 0 0 2px rgba(46, 139, 87, 0.1);
}

.auth-input:hover {
  border-color: #3CB371;
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 0.5rem;
  font-size: 0.85rem;
}

.checkbox-container {
  display: flex;
  align-items: center;
  cursor: pointer;
  color: #555;
  position: relative;
  padding-left: 25px;
}

.checkbox-container input {
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;
}

.checkmark {
  position: absolute;
  top: -1px;
  left: 0;
  height: 16px;
  width: 16px;
  background-color: #fff;
  border: 2px solid #ddd;
  border-radius: 3px;
  transition: all 0.3s ease;
}

.checkbox-container:hover input ~ .checkmark {
  border-color: #3CB371;
}

.checkbox-container input:checked ~ .checkmark {
  background-color: #2E8B57;
  border-color: #2E8B57;
}

.checkmark:after {
  content: "";
  position: absolute;
  display: none;
  left: 4px;
  top: 0px;
  width: 4px;
  height: 8px;
  border: solid white;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

.checkbox-container input:checked ~ .checkmark:after {
  display: block;
}

.forgot-password {
  color: #2E8B57;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
  font-size: 0.85rem;
}

.forgot-password:hover {
  color: #ffd400;
  text-decoration: underline;
}

.auth-btn {
  width: 100%;
  background: #2E8B57;
  color: white;
  border: none;
  padding: 12px;
  border-radius: 5px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 1rem;
}

.auth-btn:hover {
  background: #ffd400;
  color: #111;
  transform: translateY(-1px);
  box-shadow: 0 3px 8px rgba(255, 212, 0, 0.3);
}

.divider {
  display: flex;
  align-items: center;
  text-align: center;
  margin: 1.5rem 0;
  color: #777;
  font-size: 0.85rem;
  font-weight: 500;
}

.divider::before,
.divider::after {
  content: '';
  flex: 1;
  border-bottom: 1px solid #ddd;
}

.divider::before {
  margin-right: 6px;
}

.divider::after {
  margin-left: 6px;
}

.social-login {
  display: flex;
  gap: 10px;
  margin-bottom: 1.5rem;
}

.social-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 5px;
  background: white;
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.social-btn:hover {
  background-color: #f5f5f5;
  transform: translateY(-1px);
}

.social-icon {
  margin-right: 5px;
  font-size: 14px;
}

.social-btn.google .social-icon {
  color: #DB4437;
}

.social-btn.facebook .social-icon {
  color: #4267B2;
}

.auth-link-text {
  text-align: center;
  color: #666;
  font-size: 0.85rem;
  margin: 0;
}

.auth-link {
  color: #2E8B57;
  font-weight: 600;
  text-decoration: none;
  transition: color 0.3s ease;
}

.auth-link:hover {
  color: #ffd400;
  text-decoration: underline;
}

/* Focus states for accessibility */
.auth-input:focus,
.auth-btn:focus,
.auth-link:focus,
.social-btn:focus {
  outline: 2px solid #ffd400;
  outline-offset: 1px;
}

/* Ensure no gaps on any elements */
body, html, .signup-page, .signup-container, .signup-left, .signup-right {
  margin: 0;
  padding: 0;
  border: 0;
  outline: 0;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .signup-container {
    flex-direction: column;
  }
  
  .signup-left {
    height: 30vh;
  }
  
  .signup-right {
    padding: 15px;
  }
  
  .auth-card {
    padding: 1.5rem;
  }
  
  .auth-title {
    font-size: 1.5rem;
  }
  
  .signup-form-container {
    max-height: 70vh;
    overflow-y: auto;
  }
}

@media (max-width: 480px) {
  .auth-card {
    padding: 1.2rem;
  }
  
  .auth-title {
    font-size: 1.3rem;
  }
  
  .auth-input {
    padding: 10px 12px;
    font-size: 0.9rem;
  }
  
  .auth-btn {
    padding: 10px;
    font-size: 0.95rem;
  }
  
  .social-login {
    flex-direction: column;
    gap: 8px;
  }
  
  .form-options {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
  
  .forgot-password {
    margin-left: 25px;
  }
} as i need same logos for the signup page also give a css code



 {/* <a href="#" className="forgot-password">
                      Forgot password?
                    </a> */}