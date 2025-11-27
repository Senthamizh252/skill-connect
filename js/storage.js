// localStorage Management Utilities

class StorageManager {
    constructor() {
        this.initStorage();
    }

    initStorage() {
        // Initialize storage keys if they don't exist
        if (!localStorage.getItem('users')) {
            localStorage.setItem('users', JSON.stringify([]));
        }
        if (!localStorage.getItem('jobSeekers')) {
            localStorage.setItem('jobSeekers', JSON.stringify([]));
        }
        if (!localStorage.getItem('jobProviders')) {
            localStorage.setItem('jobProviders', JSON.stringify([]));
        }
        if (!localStorage.getItem('jobs')) {
            localStorage.setItem('jobs', JSON.stringify([]));
        }
        if (!localStorage.getItem('payments')) {
            localStorage.setItem('payments', JSON.stringify([]));
        }
    }

    // User management
    saveUser(userData) {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const existingIndex = users.findIndex(u => u.email === userData.email);
        
        if (existingIndex !== -1) {
            users[existingIndex] = { ...users[existingIndex], ...userData };
        } else {
            users.push(userData);
        }
        
        localStorage.setItem('users', JSON.stringify(users));
        return userData;
    }

    getUser(email) {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        return users.find(u => u.email === email);
    }

    // Job Seeker management
    saveJobSeeker(jobSeekerData) {
        const jobSeekers = JSON.parse(localStorage.getItem('jobSeekers') || '[]');
        const existingIndex = jobSeekers.findIndex(js => js.email === jobSeekerData.email);
        
        if (existingIndex !== -1) {
            jobSeekers[existingIndex] = { ...jobSeekers[existingIndex], ...jobSeekerData };
        } else {
            jobSeekers.push(jobSeekerData);
        }
        
        localStorage.setItem('jobSeekers', JSON.stringify(jobSeekers));
        return jobSeekerData;
    }

    getJobSeeker(email) {
        const jobSeekers = JSON.parse(localStorage.getItem('jobSeekers') || '[]');
        return jobSeekers.find(js => js.email === email);
    }

    // Job Provider management
    saveJobProvider(providerData) {
        const jobProviders = JSON.parse(localStorage.getItem('jobProviders') || '[]');
        const existingIndex = jobProviders.findIndex(jp => jp.email === providerData.email);
        
        if (existingIndex !== -1) {
            jobProviders[existingIndex] = { ...jobProviders[existingIndex], ...providerData };
        } else {
            jobProviders.push(providerData);
        }
        
        localStorage.setItem('jobProviders', JSON.stringify(jobProviders));
        return providerData;
    }

    getJobProvider(email) {
        const jobProviders = JSON.parse(localStorage.getItem('jobProviders') || '[]');
        return jobProviders.find(jp => jp.email === email);
    }

    // Session management
    setSession(user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
    }

    getSession() {
        const user = localStorage.getItem('currentUser');
        return user ? JSON.parse(user) : null;
    }

    clearSession() {
        localStorage.removeItem('currentUser');
    }

    // Job management
    saveJob(jobData) {
        const jobs = JSON.parse(localStorage.getItem('jobs') || '[]');
        const newJob = {
            id: Date.now().toString(),
            ...jobData,
            createdAt: new Date().toISOString()
        };
        jobs.push(newJob);
        localStorage.setItem('jobs', JSON.stringify(jobs));
        return newJob;
    }

    getJobs() {
        return JSON.parse(localStorage.getItem('jobs') || '[]');
    }

    getJob(id) {
        const jobs = this.getJobs();
        return jobs.find(j => j.id === id);
    }

    // Payment management
    savePayment(paymentData) {
        const payments = JSON.parse(localStorage.getItem('payments') || '[]');
        const payment = {
            id: Date.now().toString(),
            ...paymentData,
            timestamp: new Date().toISOString()
        };
        payments.push(payment);
        localStorage.setItem('payments', JSON.stringify(payments));
        return payment;
    }

    getUserPayments(email) {
        const payments = JSON.parse(localStorage.getItem('payments') || '[]');
        return payments.filter(p => p.userEmail === email);
    }

    // File upload handling (base64)
    saveFile(file, callback) {
        const reader = new FileReader();
        reader.onload = function(e) {
            callback(e.target.result);
        };
        reader.readAsDataURL(file);
    }
}

// Initialize storage manager
const storageManager = new StorageManager();
