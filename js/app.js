class LoginApp {
    constructor() {
        this.authService = new AuthService();
        this.init();
    }

    init() {
        this.setupEventListeners();
    }

    setupEventListeners() {
        const loginForm = document.getElementById('loginForm');
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');

        loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        
        emailInput.addEventListener('input', () => this.clearFieldValidation('emailError'));
        passwordInput.addEventListener('input', () => this.clearFieldValidation('passwordError'));
    }

    async handleLogin(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        if (!this.validateForm(email, password)) return;

        const loginBtn = e.target.querySelector('ion-button');
        this.setButtonLoading(loginBtn, true);

        const result = await this.authService.login(email, password);

        this.setButtonLoading(loginBtn, false);

        if (result.success) {
            this.showToast('Login realizado com sucesso!', 'success');
            setTimeout(() => {
                window.location.href = 'home.html';
            }, 1500);
        } else {
            this.showToast(result.error, 'error');
        }
    }


    validateForm(email, password) {
        let isValid = true;
        
        this.clearValidationMessages();
        
        if (!email) {
            this.showValidationMessage('emailError', 'Por favor, digite seu email');
            isValid = false;
        } else if (!this.validateEmail(email)) {
            this.showValidationMessage('emailError', 'Digite um email válido');
            isValid = false;
        }
        
        if (!password) {
            this.showValidationMessage('passwordError', 'Por favor, digite sua senha');
            isValid = false;
        }
        
        return isValid;
    }
    
    showValidationMessage(elementId, message) {
        const errorElement = document.getElementById(elementId);
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.classList.add('show');
        }
    }
    
    clearValidationMessages() {
        const errorElements = document.querySelectorAll('.validation-message');
        errorElements.forEach(element => {
            element.classList.remove('show');
            element.textContent = '';
        });
    }
    
    clearFieldValidation(elementId) {
        const errorElement = document.getElementById(elementId);
        if (errorElement) {
            errorElement.classList.remove('show');
            errorElement.textContent = '';
        }
    }

    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    setButtonLoading(button, isLoading) {
        if (isLoading) {
            button.setAttribute('disabled', 'true');
            button.innerHTML = `
                <ion-spinner name="crescent"></ion-spinner>
                Entrando...
            `;
        } else {
            button.removeAttribute('disabled');
            button.innerHTML = 'Entrar';
        }
    }

    showToast(message, type = 'info') {
        const toast = document.querySelector('ion-toast');
        toast.message = message;
        toast.duration = 3000;
        
        if (type === 'success') {
            toast.style.setProperty('--color', '#180358');
            toast.style.setProperty('--background', '#FFF282');
            toast.style.setProperty('--border-color', '#FF9B42');
        } else if (type === 'error') {
            toast.style.setProperty('--color', '#F5F3EA');
            toast.style.setProperty('--background', '#FF9B42');
            toast.style.setProperty('--border-color', '#180358');
        } else {
            toast.style.setProperty('--color', '#180358');
            toast.style.setProperty('--background', '#F5F3EA');
            toast.style.setProperty('--border-color', '#FF9B42');
        }
        
        toast.present();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new LoginApp();
});