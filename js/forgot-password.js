class ForgotPasswordApp {
    constructor() {
        this.authService = new AuthService();
        this.init();
    }

    init() {
        this.setupEventListeners();
    }

    setupEventListeners() {
        const forgotPasswordForm = document.getElementById('forgotPasswordForm');
        const emailInput = document.getElementById('resetEmail');

        forgotPasswordForm.addEventListener('submit', (e) => this.handlePasswordReset(e));
        
        emailInput.addEventListener('input', () => this.clearFieldValidation('emailError'));
    }

    async handlePasswordReset(e) {
        e.preventDefault();
        
        const email = document.getElementById('resetEmail').value;

        if (!this.validateEmail(email)) {
            this.showValidationMessage('emailError', 'Digite um email válido');
            return;
        }

        const resetBtn = e.target.querySelector('ion-button');
        this.setButtonLoading(resetBtn, true);

        const result = await this.authService.resetPassword(email);

        this.setButtonLoading(resetBtn, false);

        if (result.success) {
            this.showToast('Email de recuperação enviado! Verifique sua caixa de entrada.', 'success');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 3000);
        } else {
            this.showToast(result.error, 'error');
        }
    }

    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    showValidationMessage(elementId, message) {
        const errorElement = document.getElementById(elementId);
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.classList.add('show');
        }
    }
    
    clearFieldValidation(elementId) {
        const errorElement = document.getElementById(elementId);
        if (errorElement) {
            errorElement.classList.remove('show');
            errorElement.textContent = '';
        }
    }

    setButtonLoading(button, isLoading) {
        if (isLoading) {
            button.setAttribute('disabled', 'true');
            button.innerHTML = `
                <ion-spinner name="crescent"></ion-spinner>
                Enviando...
            `;
        } else {
            button.removeAttribute('disabled');
            button.innerHTML = `
                <ion-icon name="mail" slot="start"></ion-icon>
                Enviar Instruções
            `;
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
    new ForgotPasswordApp();
});
