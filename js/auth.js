// Authentication Logic

class AuthManager {
    constructor() {
        this.storage = storageManager;
    }

    // Register new user
    register(email, password, role) {
        // Validate email
        if (!this.validateEmail(email)) {
            return { success: false, message: 'Invalid email format' };
        }

        // Validate password
        if (password.length < 6) {
            return { success: false, message: 'Password must be at least 6 characters' };
        }

        // Check if user already exists
        const existingUser = this.storage.getUser(email);
        if (existingUser) {
            return { success: false, message: 'User already exists' };
        }

        // Create new user
        const user = {
            email,
            password: this.hashPassword(password), // Simple hash for demo
            role, // 'jobSeeker' or 'jobProvider'
            verified: false,
            paid: false,
            createdAt: new Date().toISOString()
        };

        this.storage.saveUser(user);
        return { success: true, user };
    }

    // Login user
    login(email, password) {
        const user = this.storage.getUser(email);
        
        if (!user) {
            return { success: false, message: 'User not found' };
        }

        if (user.password !== this.hashPassword(password)) {
            return { success: false, message: 'Invalid password' };
        }

        // Set session
        this.storage.setSession(user);
        return { success: true, user };
    }

    // Logout user
    logout() {
        this.storage.clearSession();
        window.location.href = 'index.html';
    }

    // Check if user is logged in
    isLoggedIn() {
        return this.storage.getSession() !== null;
    }

    // Get current user
    getCurrentUser() {
        return this.storage.getSession();
    }

    // Verify user profile
    verifyUser(email) {
        const user = this.storage.getUser(email);
        if (user) {
            user.verified = true;
            this.storage.saveUser(user);
            this.storage.setSession(user); // Update session
            return true;
        }
        return false;
    }

    // Mark user as paid
    markAsPaid(email) {
        const user = this.storage.getUser(email);
        if (user) {
            user.paid = true;
            this.storage.saveUser(user);
            this.storage.setSession(user); // Update session
            return true;
        }
        return false;
    }

    // Simple password hash (for demo purposes - not secure for production)
    hashPassword(password) {
        let hash = 0;
        for (let i = 0; i < password.length; i++) {
            const char = password.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; // Convert to 32bit integer
        }
        return hash.toString();
    }

    // Validate email format
    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    // Require authentication for protected pages
    requireAuth() {
        if (!this.isLoggedIn()) {
            window.location.href = 'index.html';
            return false;
        }
        return true;
    }
}

// Initialize auth manager
const authManager = new AuthManager();




















