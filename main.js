// KanthaLab.AI - Main JavaScript File

// Global state management
let currentUser = null;
let currentPage = 'landing';
let isLoggedIn = false;
let userProjects = [];
let currentProject = null;
let isAnnualBilling = false;

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('KanthaLab.AI initialized');
    
    // Check for existing session
    checkSession();
    
    // Initialize components
    initializeComponents();
    
    // Handle smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Session Management
function checkSession() {
    const session = localStorage.getItem('kanthalab_session');
    if (session) {
        try {
            const userData = JSON.parse(session);
            currentUser = userData;
            isLoggedIn = true;
            updateAuthUI();
        } catch (e) {
            console.error('Invalid session data');
            localStorage.removeItem('kanthalab_session');
        }
    }
}

function login(email, password) {
    // Simulate login - in real app, this would make API call
    const userData = {
        id: generateId(),
        email: email,
        name: email.split('@')[0],
        plan: 'free',
        credits: 10000,
        usedCredits: 0,
        joinedDate: new Date().toISOString(),
        projects: []
    };
    
    currentUser = userData;
    isLoggedIn = true;
    localStorage.setItem('kanthalab_session', JSON.stringify(userData));
    
    updateAuthUI();
    showPage('dashboard');
    showToast('Welcome to KanthaLab.AI!', 'success');
}

function logout() {
    currentUser = null;
    isLoggedIn = false;
    localStorage.removeItem('kanthalab_session');
    updateAuthUI();
    showPage('landing');
    showToast('Logged out successfully', 'info');
}

function updateAuthUI() {
    // This would update navigation and other UI elements based on auth state
    console.log('Auth UI updated', { isLoggedIn, currentUser });
}

// Page Navigation System
function showPage(pageName, data = {}) {
    currentPage = pageName;
    
    // Hide all existing content
    const mainContent = document.getElementById('main-content');
    
    // Generate page content based on page name
    let pageHTML = '';
    
    switch(pageName) {
        case 'landing':
            // Landing page is already in the HTML, just show it
            return;
            
        case 'signup':
            pageHTML = generateSignupPage();
            break;
            
        case 'login':
            pageHTML = generateLoginPage();
            break;
            
        case 'dashboard':
            if (!isLoggedIn) {
                showPage('login');
                return;
            }
            pageHTML = generateDashboardPage();
            break;
            
        case 'studio':
            if (!isLoggedIn) {
                showPage('login');
                return;
            }
            pageHTML = generateStudioPage(data);
            break;
            
        case 'voice-cloning':
            if (!isLoggedIn) {
                showPage('login');
                return;
            }
            pageHTML = generateVoiceCloningPage();
            break;
            
        case 'dubbing':
            if (!isLoggedIn) {
                showPage('login');
                return;
            }
            pageHTML = generateDubbingPage();
            break;
            
        case 'api':
            pageHTML = generateApiPage();
            break;
            
        case 'help':
            pageHTML = generateHelpPage();
            break;
            
        case 'contact':
            pageHTML = generateContactPage();
            break;
            
        case 'pricing':
            // Scroll to pricing section on landing page
            document.getElementById('pricing').scrollIntoView({ behavior: 'smooth' });
            return;
            
        default:
            pageHTML = '<div class="pt-20 text-center"><h1>Page Not Found</h1></div>';
    }
    
    mainContent.innerHTML = pageHTML;
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Initialize page-specific components
    initPageComponents(pageName);
}

// Page Generators
function generateSignupPage() {
    return `
        <div class="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div class="max-w-md w-full space-y-8">
                <div class="text-center">
                    <div class="flex justify-center mb-4">
                        <div class="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                            <i class="fas fa-microphone text-white text-lg"></i>
                        </div>
                    </div>
                    <h2 class="text-3xl font-bold text-gray-900">Create your account</h2>
                    <p class="mt-2 text-sm text-gray-600">
                        Start creating ultra-realistic AI voices today
                    </p>
                </div>
                
                <form id="signup-form" class="mt-8 space-y-6" onsubmit="handleSignup(event)">
                    <div class="space-y-4">
                        <div>
                            <label for="signup-name" class="block text-sm font-medium text-gray-700">Full Name</label>
                            <input id="signup-name" name="name" type="text" required 
                                class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" 
                                placeholder="Enter your full name">
                        </div>
                        
                        <div>
                            <label for="signup-email" class="block text-sm font-medium text-gray-700">Email address</label>
                            <input id="signup-email" name="email" type="email" required 
                                class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" 
                                placeholder="Enter your email">
                        </div>
                        
                        <div>
                            <label for="signup-password" class="block text-sm font-medium text-gray-700">Password</label>
                            <input id="signup-password" name="password" type="password" required 
                                class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" 
                                placeholder="Create a password">
                        </div>
                        
                        <div>
                            <label for="signup-plan" class="block text-sm font-medium text-gray-700">Choose Plan</label>
                            <select id="signup-plan" name="plan" required 
                                class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500">
                                <option value="free">Free - $0/month</option>
                                <option value="starter">Starter - $5/month</option>
                                <option value="creator" selected>Creator - $11/month</option>
                                <option value="pro">Pro - $99/month</option>
                            </select>
                        </div>
                        
                        <div class="flex items-center">
                            <input id="terms" name="terms" type="checkbox" required 
                                class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded">
                            <label for="terms" class="ml-2 block text-sm text-gray-700">
                                I agree to the <a href="#" class="text-blue-600 hover:text-blue-500">Terms of Service</a> and 
                                <a href="#" class="text-blue-600 hover:text-blue-500">Privacy Policy</a>
                            </label>
                        </div>
                    </div>
                    
                    <button type="submit" 
                        class="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors">
                        Create Account
                    </button>
                    
                    <div class="text-center">
                        <p class="text-sm text-gray-600">
                            Already have an account? 
                            <button type="button" onclick="showPage('login')" class="font-medium text-blue-600 hover:text-blue-500">
                                Sign in
                            </button>
                        </p>
                    </div>
                </form>
                
                <!-- Social Signup -->
                <div class="mt-6">
                    <div class="relative">
                        <div class="absolute inset-0 flex items-center">
                            <div class="w-full border-t border-gray-300"></div>
                        </div>
                        <div class="relative flex justify-center text-sm">
                            <span class="px-2 bg-gray-50 text-gray-500">Or continue with</span>
                        </div>
                    </div>
                    
                    <div class="mt-6 grid grid-cols-2 gap-3">
                        <button onclick="handleSocialSignup('google')" 
                            class="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors">
                            <i class="fab fa-google text-red-500"></i>
                            <span class="ml-2">Google</span>
                        </button>
                        
                        <button onclick="handleSocialSignup('github')" 
                            class="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors">
                            <i class="fab fa-github text-gray-900"></i>
                            <span class="ml-2">GitHub</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function generateLoginPage() {
    return `
        <div class="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div class="max-w-md w-full space-y-8">
                <div class="text-center">
                    <div class="flex justify-center mb-4">
                        <div class="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                            <i class="fas fa-microphone text-white text-lg"></i>
                        </div>
                    </div>
                    <h2 class="text-3xl font-bold text-gray-900">Sign in to your account</h2>
                    <p class="mt-2 text-sm text-gray-600">
                        Welcome back to KanthaLab.AI
                    </p>
                </div>
                
                <form id="login-form" class="mt-8 space-y-6" onsubmit="handleLogin(event)">
                    <div class="space-y-4">
                        <div>
                            <label for="login-email" class="block text-sm font-medium text-gray-700">Email address</label>
                            <input id="login-email" name="email" type="email" required 
                                class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" 
                                placeholder="Enter your email">
                        </div>
                        
                        <div>
                            <label for="login-password" class="block text-sm font-medium text-gray-700">Password</label>
                            <input id="login-password" name="password" type="password" required 
                                class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" 
                                placeholder="Enter your password">
                        </div>
                        
                        <div class="flex items-center justify-between">
                            <div class="flex items-center">
                                <input id="remember-me" name="remember-me" type="checkbox" 
                                    class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded">
                                <label for="remember-me" class="ml-2 block text-sm text-gray-700">
                                    Remember me
                                </label>
                            </div>
                            
                            <div class="text-sm">
                                <a href="#" class="font-medium text-blue-600 hover:text-blue-500">
                                    Forgot your password?
                                </a>
                            </div>
                        </div>
                    </div>
                    
                    <button type="submit" 
                        class="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors">
                        Sign in
                    </button>
                    
                    <div class="text-center">
                        <p class="text-sm text-gray-600">
                            Don't have an account? 
                            <button type="button" onclick="showPage('signup')" class="font-medium text-blue-600 hover:text-blue-500">
                                Sign up
                            </button>
                        </p>
                    </div>
                </form>
                
                <!-- Social Login -->
                <div class="mt-6">
                    <div class="relative">
                        <div class="absolute inset-0 flex items-center">
                            <div class="w-full border-t border-gray-300"></div>
                        </div>
                        <div class="relative flex justify-center text-sm">
                            <span class="px-2 bg-gray-50 text-gray-500">Or continue with</span>
                        </div>
                    </div>
                    
                    <div class="mt-6 grid grid-cols-2 gap-3">
                        <button onclick="handleSocialLogin('google')" 
                            class="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors">
                            <i class="fab fa-google text-red-500"></i>
                            <span class="ml-2">Google</span>
                        </button>
                        
                        <button onclick="handleSocialLogin('github')" 
                            class="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-text-700 bg-white hover:bg-gray-50 transition-colors">
                            <i class="fab fa-github text-gray-900"></i>
                            <span class="ml-2">GitHub</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function generateDashboardPage() {
    const user = currentUser;
    const creditUsage = (user.usedCredits / user.credits) * 100;
    
    return `
        <div class="min-h-screen bg-gray-50">
            <!-- Dashboard Header -->
            <header class="bg-white shadow-sm">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div class="flex items-center justify-between">
                        <div class="flex items-center space-x-4">
                            <button onclick="showPage('landing')" class="text-gray-600 hover:text-blue-600">
                                <i class="fas fa-arrow-left"></i>
                            </button>
                            <div>
                                <h1 class="text-2xl font-bold text-gray-900">Dashboard</h1>
                                <p class="text-gray-600">Welcome back, ${user.name}!</p>
                            </div>
                        </div>
                        
                        <div class="flex items-center space-x-4">
                            <!-- User Menu -->
                            <div class="relative">
                                <button onclick="toggleUserMenu()" class="flex items-center space-x-2 bg-gray-100 rounded-lg px-3 py-2 hover:bg-gray-200 transition-colors">
                                    <div class="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                                        ${user.name.charAt(0).toUpperCase()}
                                    </div>
                                    <span class="text-gray-700">${user.name}</span>
                                    <i class="fas fa-chevron-down text-gray-500 text-xs"></i>
                                </button>
                                
                                <div id="user-menu" class="hidden absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                                    <div class="py-1">
                                        <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Profile Settings</a>
                                        <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Billing</a>
                                        <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">API Keys</a>
                                        <hr class="my-1">
                                        <button onclick="logout()" class="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100">Sign out</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>
            
            <!-- Dashboard Content -->
            <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <!-- Stats Cards -->
                <div class="grid md:grid-cols-4 gap-6 mb-8">
                    <!-- Credits Usage -->
                    <div class="bg-white rounded-xl p-6 shadow-sm">
                        <div class="flex items-center justify-between mb-4">
                            <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                <i class="fas fa-coins text-blue-600"></i>
                            </div>
                            <span class="text-xs font-medium px-2 py-1 bg-blue-100 text-blue-600 rounded-full">
                                ${user.plan.toUpperCase()}
                            </span>
                        </div>
                        <div class="space-y-2">
                            <div class="flex items-center justify-between">
                                <span class="text-sm text-gray-600">Credits Used</span>
                                <span class="text-sm font-medium text-gray-900">${user.usedCredits.toLocaleString()}</span>
                            </div>
                            <div class="w-full bg-gray-200 rounded-full h-2">
                                <div class="bg-blue-600 h-2 rounded-full transition-all duration-300" style="width: ${creditUsage}%"></div>
                            </div>
                            <div class="flex items-center justify-between">
                                <span class="text-xs text-gray-500">${user.credits.toLocaleString()} total</span>
                                <span class="text-xs text-gray-500">${creditUsage.toFixed(1)}% used</span>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Projects -->
                    <div class="bg-white rounded-xl p-6 shadow-sm">
                        <div class="flex items-center justify-between mb-4">
                            <div class="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                                <i class="fas fa-folder text-green-600"></i>
                            </div>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-900">${user.projects.length}</h3>
                        <p class="text-sm text-gray-600">Active Projects</p>
                    </div>
                    
                    <!-- Generated Audio -->
                    <div class="bg-white rounded-xl p-6 shadow-sm">
                        <div class="flex items-center justify-between mb-4">
                            <div class="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                                <i class="fas fa-waveform text-purple-600"></i>
                            </div>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-900">24</h3>
                        <p class="text-sm text-gray-600">Audio Files</p>
                    </div>
                    
                    <!-- API Calls -->
                    <div class="bg-white rounded-xl p-6 shadow-sm">
                        <div class="flex items-center justify-between mb-4">
                            <div class="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                                <i class="fas fa-code text-yellow-600"></i>
                            </div>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-900">1.2K</h3>
                        <p class="text-sm text-gray-600">API Calls</p>
                    </div>
                </div>
                
                <!-- Quick Actions -->
                <div class="grid md:grid-cols-3 gap-6 mb-8">
                    <!-- Create New Project -->
                    <button onclick="createNewProject()" class="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border-2 border-dashed border-gray-200 hover:border-blue-500 text-center">
                        <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                            <i class="fas fa-plus text-blue-600 text-xl"></i>
                        </div>
                        <h3 class="text-lg font-semibold text-gray-900 mb-2">Create New Project</h3>
                        <p class="text-gray-600">Start generating voices for your content</p>
                    </button>
                    
                    <!-- Clone Voice -->
                    <button onclick="showPage('voice-cloning')" class="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow text-center">
                        <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                            <i class="fas fa-user-friends text-purple-600 text-xl"></i>
                        </div>
                        <h3 class="text-lg font-semibold text-gray-900 mb-2">Clone a Voice</h3>
                        <p class="text-gray-600">Create custom voice from audio samples</p>
                    </button>
                    
                    <!-- Dubbing Studio -->
                    <button onclick="showPage('dubbing')" class="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow text-center">
                        <div class="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                            <i class="fas fa-video text-red-600 text-xl"></i>
                        </div>
                        <h3 class="text-lg font-semibold text-gray-900 mb-2">Dubbing Studio</h3>
                        <p class="text-gray-600">Add AI voices to your videos</p>
                    </button>
                </div>
                
                <!-- Recent Activity -->
                <div class="bg-white rounded-xl shadow-sm">
                    <div class="px-6 py-4 border-b border-gray-200">
                        <h3 class="text-lg font-semibold text-gray-900">Recent Activity</h3>
                    </div>
                    
                    <div class="p-6">
                        <div class="space-y-4">
                            <div class="flex items-center space-x-4">
                                <div class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                    <i class="fas fa-microphone text-blue-600 text-xs"></i>
                                </div>
                                <div class="flex-1">
                                    <p class="text-sm font-medium text-gray-900">Generated Bengali voice sample</p>
                                    <p class="text-xs text-gray-500">2 hours ago</p>
                                </div>
                                <button class="text-blue-600 hover:text-blue-700 text-sm">Play</button>
                            </div>
                            
                            <div class="flex items-center space-x-4">
                                <div class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                                    <i class="fas fa-folder text-green-600 text-xs"></i>
                                </div>
                                <div class="flex-1">
                                    <p class="text-sm font-medium text-gray-900">Created project "Podcast Episode 1"</p>
                                    <p class="text-xs text-gray-500">1 day ago</p>
                                </div>
                                <button class="text-blue-600 hover:text-blue-700 text-sm">Open</button>
                            </div>
                            
                            <div class="flex items-center space-x-4">
                                <div class="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                                    <i class="fas fa-user-friends text-purple-600 text-xs"></i>
                                </div>
                                <div class="flex-1">
                                    <p class="text-sm font-medium text-gray-900">Voice clone "Custom Voice 1" trained</p>
                                    <p class="text-xs text-gray-500">3 days ago</p>
                                </div>
                                <button class="text-blue-600 hover:text-blue-700 text-sm">Use</button>
                            </div>
                        </div>
                        
                        <div class="mt-6 text-center">
                            <button class="text-blue-600 hover:text-blue-700 text-sm font-medium">View all activity</button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    `;
}

// Event Handlers
function handleSignup(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const userData = {
        name: formData.get('name'),
        email: formData.get('email'),
        password: formData.get('password'),
        plan: formData.get('plan')
    };
    
    showToast('Creating your account...', 'info');
    
    // Simulate API call
    setTimeout(() => {
        login(userData.email, userData.password);
        showToast('Account created successfully! Welcome to KanthaLab.AI!', 'success');
    }, 1500);
}

function handleLogin(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const email = formData.get('email');
    const password = formData.get('password');
    
    showToast('Signing in...', 'info');
    
    // Simulate API call
    setTimeout(() => {
        login(email, password);
    }, 1000);
}

function handleSocialSignup(provider) {
    showToast(`Signing up with ${provider}...`, 'info');
    
    // Simulate OAuth flow
    setTimeout(() => {
        login(`user@${provider}.com`, 'social_auth');
        showToast(`Successfully signed up with ${provider}!`, 'success');
    }, 1500);
}

function handleSocialLogin(provider) {
    showToast(`Signing in with ${provider}...`, 'info');
    
    // Simulate OAuth flow
    setTimeout(() => {
        login(`user@${provider}.com`, 'social_auth');
        showToast(`Successfully signed in with ${provider}!`, 'success');
    }, 1500);
}

// Demo Functions
function playDemo() {
    const demoPlayer = document.getElementById('demo-player');
    if (demoPlayer) {
        demoPlayer.classList.remove('hidden');
    }
    showToast('Playing demo voice...', 'info');
}

function generateDemo() {
    const text = document.getElementById('demo-text').value;
    if (!text.trim()) {
        showToast('Please enter some text to generate', 'warning');
        return;
    }
    
    // Show loading state
    const button = event.target;
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-spinner spinning"></i> <span>Generating...</span>';
    button.disabled = true;
    
    // Simulate generation
    setTimeout(() => {
        const demoPlayer = document.getElementById('demo-player');
        if (demoPlayer) {
            demoPlayer.classList.remove('hidden');
        }
        
        button.innerHTML = originalText;
        button.disabled = false;
        
        showToast('Voice generated successfully!', 'success');
    }, 3000);
}

// Navigation Functions
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    mobileMenu.classList.toggle('hidden');
}

function toggleUserMenu() {
    const userMenu = document.getElementById('user-menu');
    userMenu.classList.toggle('hidden');
}

function toggleBilling() {
    isAnnualBilling = !isAnnualBilling;
    const toggle = document.getElementById('billing-toggle');
    
    if (isAnnualBilling) {
        toggle.style.transform = 'translateX(24px)';
        toggle.parentElement.style.backgroundColor = '#3b82f6';
    } else {
        toggle.style.transform = 'translateX(0)';
        toggle.parentElement.style.backgroundColor = '#e5e7eb';
    }
    
    // Update pricing display (would update prices here)
    console.log('Billing mode:', isAnnualBilling ? 'Annual' : 'Monthly');
}

// Project Management
function createNewProject() {
    if (!isLoggedIn) {
        showPage('login');
        return;
    }
    
    const projectName = prompt('Enter project name:');
    if (projectName) {
        const project = {
            id: generateId(),
            name: projectName,
            createdAt: new Date().toISOString(),
            tracks: [],
            settings: {}
        };
        
        currentUser.projects.push(project);
        currentProject = project;
        
        // Save to localStorage
        localStorage.setItem('kanthalab_session', JSON.stringify(currentUser));
        
        showPage('studio', { project });
        showToast(`Project "${projectName}" created!`, 'success');
    }
}

// Utility Functions
function generateId() {
    return 'id_' + Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
}

function showToast(message, type = 'info') {
    // Remove existing toasts
    const existingToasts = document.querySelectorAll('.toast');
    existingToasts.forEach(toast => toast.remove());
    
    const toast = document.createElement('div');
    toast.className = `toast fixed top-4 right-4 px-6 py-3 rounded-lg shadow-lg z-50 transform transition-transform duration-300 translate-x-full`;
    
    const colors = {
        success: 'bg-green-500 text-white',
        error: 'bg-red-500 text-white',
        warning: 'bg-yellow-500 text-white',
        info: 'bg-blue-500 text-white'
    };
    
    toast.className += ` ${colors[type] || colors.info}`;
    toast.innerHTML = `
        <div class="flex items-center space-x-2">
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" class="ml-4 text-white hover:text-gray-200">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    // Animate in
    setTimeout(() => {
        toast.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (toast.parentElement) {
            toast.style.transform = 'translateX(full)';
            setTimeout(() => toast.remove(), 300);
        }
    }, 5000);
}

function initializeComponents() {
    // Initialize any components that need setup
    console.log('Components initialized');
}

function initPageComponents(pageName) {
    // Initialize page-specific components
    switch(pageName) {
        case 'studio':
            initStudioComponents();
            break;
        case 'dashboard':
            initDashboardComponents();
            break;
        default:
            break;
    }
}

function initStudioComponents() {
    // Initialize studio-specific components
    console.log('Studio components initialized');
}

function initDashboardComponents() {
    // Initialize dashboard-specific components
    console.log('Dashboard components initialized');
}

// Add more page generators as needed...
function generateStudioPage(data) {
    const project = data.project || currentProject || { name: 'New Project', tracks: [] };
    
    return `
        <div class="min-h-screen bg-gray-900 text-white">
            <!-- Studio Header -->
            <header class="bg-gray-800 border-b border-gray-700">
                <div class="px-6 py-4">
                    <div class="flex items-center justify-between">
                        <div class="flex items-center space-x-4">
                            <button onclick="showPage('dashboard')" class="text-gray-400 hover:text-white transition-colors">
                                <i class="fas fa-arrow-left"></i>
                            </button>
                            <div>
                                <h1 class="text-xl font-semibold">${project.name}</h1>
                                <p class="text-sm text-gray-400">Audio Studio</p>
                            </div>
                        </div>
                        
                        <div class="flex items-center space-x-4">
                            <button onclick="saveProject()" class="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                                <i class="fas fa-save mr-2"></i>Save
                            </button>
                            <button onclick="exportProject()" class="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                                <i class="fas fa-download mr-2"></i>Export
                            </button>
                        </div>
                    </div>
                </div>
            </header>
            
            <!-- Studio Content -->
            <div class="flex h-screen">
                <!-- Left Sidebar - Text Editor & Controls -->
                <div class="w-1/3 bg-gray-800 border-r border-gray-700 flex flex-col">
                    <!-- Text Input Section -->
                    <div class="p-6 border-b border-gray-700">
                        <h3 class="text-lg font-semibold mb-4">Script Editor</h3>
                        <div class="space-y-4">
                            <textarea id="studio-text" placeholder="Enter your script here..." 
                                class="w-full h-32 bg-gray-700 border border-gray-600 rounded-lg p-3 text-white resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">আমি কান্থা ল্যাব এআই এর স্টুডিও ইন্টারফেসে আছি। এখানে আমি পেশাদার মানের অডিও তৈরি করতে পারি।</textarea>
                            
                            <!-- Voice Selection -->
                            <div class="grid grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-sm font-medium text-gray-300 mb-2">Voice</label>
                                    <select id="studio-voice" class="w-full bg-gray-700 border border-gray-600 rounded-lg p-2 text-white focus:ring-2 focus:ring-blue-500">
                                        <optgroup label="Bengali">
                                            <option value="bengali_female_1">রিয়া (Female)</option>
                                            <option value="bengali_male_1">অর্জুন (Male)</option>
                                            <option value="bengali_female_2">শর্মিলা (Female)</option>
                                        </optgroup>
                                        <optgroup label="English">
                                            <option value="english_female_1">Sarah (Female)</option>
                                            <option value="english_male_1">James (Male)</option>
                                            <option value="english_female_2">Emma (Female)</option>
                                        </optgroup>
                                        <optgroup label="Custom Clones">
                                            <option value="custom_1">My Voice Clone</option>
                                        </optgroup>
                                    </select>
                                </div>
                                
                                <div>
                                    <label class="block text-sm font-medium text-gray-300 mb-2">Language</label>
                                    <select id="studio-language" class="w-full bg-gray-700 border border-gray-600 rounded-lg p-2 text-white focus:ring-2 focus:ring-blue-500">
                                        <option value="bn">Bengali (বাংলা)</option>
                                        <option value="en">English</option>
                                        <option value="hi">Hindi (हिन्दी)</option>
                                        <option value="ur">Urdu (اردو)</option>
                                    </select>
                                </div>
                            </div>
                            
                            <!-- Voice Controls -->
                            <div class="space-y-4">
                                <div>
                                    <label class="block text-sm font-medium text-gray-300 mb-2">Speed: <span id="speed-value">1.0x</span></label>
                                    <input type="range" id="studio-speed" min="0.5" max="2.0" step="0.1" value="1.0" 
                                        class="w-full accent-blue-600" onchange="updateSpeedValue(this.value)">
                                </div>
                                
                                <div>
                                    <label class="block text-sm font-medium text-gray-300 mb-2">Pitch: <span id="pitch-value">0</span></label>
                                    <input type="range" id="studio-pitch" min="-12" max="12" step="1" value="0" 
                                        class="w-full accent-blue-600" onchange="updatePitchValue(this.value)">
                                </div>
                                
                                <div>
                                    <label class="block text-sm font-medium text-gray-300 mb-2">Emotion</label>
                                    <select id="studio-emotion" class="w-full bg-gray-700 border border-gray-600 rounded-lg p-2 text-white focus:ring-2 focus:ring-blue-500">
                                        <option value="neutral">Neutral</option>
                                        <option value="happy">Happy</option>
                                        <option value="sad">Sad</option>
                                        <option value="excited">Excited</option>
                                        <option value="calm">Calm</option>
                                        <option value="angry">Angry</option>
                                    </select>
                                </div>
                            </div>
                            
                            <!-- Generate Button -->
                            <button onclick="generateStudioAudio()" 
                                class="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2">
                                <i class="fas fa-magic"></i>
                                <span>Generate Audio</span>
                            </button>
                        </div>
                    </div>
                    
                    <!-- Voice Library -->
                    <div class="p-6 flex-1 overflow-y-auto">
                        <h3 class="text-lg font-semibold mb-4">Voice Library</h3>
                        <div class="space-y-3">
                            <div class="bg-gray-700 rounded-lg p-4">
                                <div class="flex items-center justify-between mb-2">
                                    <span class="font-medium">রিয়া (Bengali Female)</span>
                                    <button class="text-blue-400 hover:text-blue-300 text-sm">
                                        <i class="fas fa-play"></i>
                                    </button>
                                </div>
                                <p class="text-xs text-gray-400">Professional, warm, conversational</p>
                            </div>
                            
                            <div class="bg-gray-700 rounded-lg p-4">
                                <div class="flex items-center justify-between mb-2">
                                    <span class="font-medium">অর্জুন (Bengali Male)</span>
                                    <button class="text-blue-400 hover:text-blue-300 text-sm">
                                        <i class="fas fa-play"></i>
                                    </button>
                                </div>
                                <p class="text-xs text-gray-400">Deep, authoritative, clear</p>
                            </div>
                            
                            <div class="bg-gray-700 rounded-lg p-4">
                                <div class="flex items-center justify-between mb-2">
                                    <span class="font-medium">Sarah (English Female)</span>
                                    <button class="text-blue-400 hover:text-blue-300 text-sm">
                                        <i class="fas fa-play"></i>
                                    </button>
                                </div>
                                <p class="text-xs text-gray-400">Natural, friendly, articulate</p>
                            </div>
                            
                            <button onclick="showPage('voice-cloning')" 
                                class="w-full border-2 border-dashed border-gray-600 hover:border-blue-500 rounded-lg p-4 text-center text-gray-400 hover:text-white transition-colors">
                                <i class="fas fa-plus mb-2"></i><br>
                                <span class="text-sm">Create Voice Clone</span>
                            </button>
                        </div>
                    </div>
                </div>
                
                <!-- Main Timeline Area -->
                <div class="flex-1 flex flex-col">
                    <!-- Timeline Header -->
                    <div class="bg-gray-800 border-b border-gray-700 p-4">
                        <div class="flex items-center justify-between">
                            <div class="flex items-center space-x-4">
                                <button onclick="playTimeline()" class="w-10 h-10 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center text-white transition-colors">
                                    <i id="play-icon" class="fas fa-play"></i>
                                </button>
                                <button onclick="stopTimeline()" class="w-10 h-10 bg-gray-600 hover:bg-gray-500 rounded-full flex items-center justify-center text-white transition-colors">
                                    <i class="fas fa-stop"></i>
                                </button>
                                
                                <div class="text-sm text-gray-400">
                                    <span id="timeline-time">00:00</span> / <span id="timeline-duration">00:00</span>
                                </div>
                            </div>
                            
                            <div class="flex items-center space-x-4">
                                <button onclick="addTrack()" class="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                                    <i class="fas fa-plus mr-2"></i>Add Track
                                </button>
                                <button onclick="clearTracks()" class="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                                    <i class="fas fa-trash mr-2"></i>Clear
                                </button>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Timeline Tracks -->
                    <div id="timeline-container" class="flex-1 bg-gray-900 p-4 overflow-auto">
                        <div class="space-y-4">
                            <!-- Track 1 -->
                            <div class="bg-gray-800 rounded-lg p-4">
                                <div class="flex items-center justify-between mb-4">
                                    <div class="flex items-center space-x-3">
                                        <span class="text-sm font-medium">Track 1</span>
                                        <span class="text-xs text-gray-400">রিয়া (Bengali Female)</span>
                                    </div>
                                    <div class="flex items-center space-x-2">
                                        <button class="text-gray-400 hover:text-white text-sm">
                                            <i class="fas fa-volume-up"></i>
                                        </button>
                                        <button class="text-gray-400 hover:text-white text-sm">
                                            <i class="fas fa-cog"></i>
                                        </button>
                                        <button class="text-red-400 hover:text-red-300 text-sm">
                                            <i class="fas fa-trash"></i>
                                        </button>
                                    </div>
                                </div>
                                
                                <!-- Waveform Placeholder -->
                                <div class="bg-gray-700 rounded-lg h-20 flex items-center px-4">
                                    <div class="flex items-center space-x-1 opacity-50">
                                        <div class="w-1 bg-blue-500 rounded" style="height: 20px;"></div>
                                        <div class="w-1 bg-blue-500 rounded" style="height: 35px;"></div>
                                        <div class="w-1 bg-blue-500 rounded" style="height: 25px;"></div>
                                        <div class="w-1 bg-blue-500 rounded" style="height: 45px;"></div>
                                        <div class="w-1 bg-blue-500 rounded" style="height: 15px;"></div>
                                        <div class="w-1 bg-blue-500 rounded" style="height: 30px;"></div>
                                        <div class="w-1 bg-blue-500 rounded" style="height: 40px;"></div>
                                        <div class="w-1 bg-blue-500 rounded" style="height: 20px;"></div>
                                    </div>
                                    <span class="ml-4 text-gray-400 text-sm">Drop audio here or generate from text</span>
                                </div>
                            </div>
                            
                            <!-- Add Track Placeholder -->
                            <button onclick="addTrack()" 
                                class="w-full border-2 border-dashed border-gray-600 hover:border-blue-500 rounded-lg p-8 text-center text-gray-400 hover:text-white transition-colors">
                                <i class="fas fa-plus text-2xl mb-2"></i><br>
                                <span>Add New Track</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function generateVoiceCloningPage() {
    return `
        <div class="min-h-screen bg-gray-50">
            <div class="text-center py-20">
                <h1 class="text-3xl font-bold text-gray-900 mb-4">Voice Cloning</h1>
                <p class="text-gray-600 mb-8">Upload audio samples to create custom voices</p>
                <button onclick="showPage('dashboard')" class="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                    Back to Dashboard
                </button>
            </div>
        </div>
    `;
}

function generateDubbingPage() {
    return `
        <div class="min-h-screen bg-gray-50">
            <div class="text-center py-20">
                <h1 class="text-3xl font-bold text-gray-900 mb-4">Dubbing Studio</h1>
                <p class="text-gray-600 mb-8">Automated lip-sync dubbing for your videos</p>
                <button onclick="showPage('dashboard')" class="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                    Back to Dashboard
                </button>
            </div>
        </div>
    `;
}

function generateApiPage() {
    return `
        <div class="min-h-screen bg-gray-50 pt-20">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div class="text-center mb-12">
                    <h1 class="text-4xl font-bold text-gray-900 mb-4">API Documentation</h1>
                    <p class="text-xl text-gray-600">Integrate KanthaLab.AI into your applications</p>
                </div>
                
                <div class="bg-white rounded-xl shadow-sm p-8">
                    <h2 class="text-2xl font-semibold text-gray-900 mb-6">Getting Started</h2>
                    
                    <div class="space-y-8">
                        <div>
                            <h3 class="text-lg font-medium text-gray-900 mb-4">Authentication</h3>
                            <div class="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                                curl -H "Authorization: Bearer YOUR_API_KEY" \\<br>
                                &nbsp;&nbsp;&nbsp;&nbsp; https://api.kanthalab.ai/v1/tts
                            </div>
                        </div>
                        
                        <div>
                            <h3 class="text-lg font-medium text-gray-900 mb-4">Text-to-Speech</h3>
                            <div class="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                                POST /v1/tts<br>
                                {<br>
                                &nbsp;&nbsp;"text": "আমি কান্থা ল্যাব এআই",<br>
                                &nbsp;&nbsp;"voice": "bengali_female_1",<br>
                                &nbsp;&nbsp;"speed": 1.0<br>
                                }
                            </div>
                        </div>
                        
                        <div>
                            <h3 class="text-lg font-medium text-gray-900 mb-4">Voice Cloning</h3>
                            <div class="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                                POST /v1/voices/clone<br>
                                Content-Type: multipart/form-data<br>
                                {<br>
                                &nbsp;&nbsp;"audio_file": file,<br>
                                &nbsp;&nbsp;"name": "My Custom Voice"<br>
                                }
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function generateHelpPage() {
    return `
        <div class="min-h-screen bg-gray-50 pt-20">
            <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div class="text-center mb-12">
                    <h1 class="text-4xl font-bold text-gray-900 mb-4">Help Center</h1>
                    <p class="text-xl text-gray-600">Find answers and get support</p>
                </div>
                
                <div class="space-y-6">
                    <div class="bg-white rounded-xl shadow-sm p-6">
                        <h3 class="text-lg font-semibold text-gray-900 mb-4">Getting Started</h3>
                        <ul class="space-y-2 text-gray-600">
                            <li><a href="#" class="hover:text-blue-600">How to create your first voice</a></li>
                            <li><a href="#" class="hover:text-blue-600">Understanding credits and usage</a></li>
                            <li><a href="#" class="hover:text-blue-600">Setting up voice cloning</a></li>
                        </ul>
                    </div>
                    
                    <div class="bg-white rounded-xl shadow-sm p-6">
                        <h3 class="text-lg font-semibold text-gray-900 mb-4">API & Integration</h3>
                        <ul class="space-y-2 text-gray-600">
                            <li><a href="#" class="hover:text-blue-600">API authentication</a></li>
                            <li><a href="#" class="hover:text-blue-600">SDK documentation</a></li>
                            <li><a href="#" class="hover:text-blue-600">Webhook setup</a></li>
                        </ul>
                    </div>
                    
                    <div class="bg-white rounded-xl shadow-sm p-6">
                        <h3 class="text-lg font-semibold text-gray-900 mb-4">Billing & Plans</h3>
                        <ul class="space-y-2 text-gray-600">
                            <li><a href="#" class="hover:text-blue-600">Upgrade your plan</a></li>
                            <li><a href="#" class="hover:text-blue-600">Understanding billing cycles</a></li>
                            <li><a href="#" class="hover:text-blue-600">Credit usage tracking</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function generateContactPage() {
    return `
        <div class="min-h-screen bg-gray-50 pt-20">
            <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div class="text-center mb-12">
                    <h1 class="text-4xl font-bold text-gray-900 mb-4">Contact Sales</h1>
                    <p class="text-xl text-gray-600">Get in touch for enterprise solutions</p>
                </div>
                
                <div class="bg-white rounded-xl shadow-sm p-8">
                    <form class="space-y-6">
                        <div class="grid md:grid-cols-2 gap-6">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                                <input type="text" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                                <input type="text" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            </div>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
                            <input type="email" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Company</label>
                            <input type="text" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Message</label>
                            <textarea rows="5" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"></textarea>
                        </div>
                        
                        <button type="submit" class="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-semibold transition-colors">
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </div>
    `;
}

// Global click handler to close dropdowns
document.addEventListener('click', function(event) {
    // Close user menu if clicked outside
    const userMenu = document.getElementById('user-menu');
    const userMenuButton = event.target.closest('[onclick="toggleUserMenu()"]');
    
    if (userMenu && !userMenuButton && !userMenu.contains(event.target)) {
        userMenu.classList.add('hidden');
    }
});