class HomeApp {
    constructor() {
        this.authService = new AuthService();
        this.init();
    }

    init() {
        this.checkAuthState();
        this.displayUserInfo();
    }

    async checkAuthState() {
        const user = await this.authService.getCurrentUser();
        if (!user) {
            window.location.href = '/index.html';
            return;
        }
    }

    async displayUserInfo() {
        const user = await this.authService.getCurrentUser();
        if (user && user.email) {
            const userEmailElement = document.getElementById('userEmail');
            userEmailElement.textContent = `Logado como: ${user.email}`;
        }
    }

    async handleLogout() {
        const result = await this.authService.logout();
        
        if (result.success) {
            this.showToast('Logout realizado com sucesso!', 'success');
            setTimeout(() => {
                window.location.href = '/index.html';
            }, 1500);
        } else {
            this.showToast('Erro ao fazer logout', 'error');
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

function handleLogout() {
    if (window.homeApp) {
        window.homeApp.handleLogout();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.homeApp = new HomeApp();
});
