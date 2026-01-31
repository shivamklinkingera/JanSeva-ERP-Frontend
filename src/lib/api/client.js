const API_BASE_URL = process.env. NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

class ApiClient {
 constructor() {
 this.baseURL = API_BASE_URL;
 this.token = null;
 }

 setToken(token) {
 this.token = token;
 if (typeof window !== 'undefined') {
 localStorage.setItem('token', token);
 }
 }

 getToken() {
 if (this.token) return this.token;
 if (typeof window !== 'undefined') {
 return localStorage.getItem('token');
 }
 return null;
 }

 clearToken() {
 this.token = null;
 if (typeof window !== 'undefined') {
 localStorage.removeItem('token');
 }
 }

 async request(endpoint, options = {}) {
 const url = `${this.baseURL}${endpoint}`;
 const token = this.getToken();

 const config = {
 headers: {
 'Content-Type': 'application/json',
 ...(token && { Authorization: `Bearer ${token}` }),
 ...options.headers,
 },
 ...options,
 };

 if (config.body && typeof config.body === 'string') {
 // Body is already a string, don't stringify again
 } else if (config.body && typeof config.body === 'object') {
 config.body = JSON.stringify(config.body);
 }

 try {
 const response = await fetch(url, config);

 // Check if response is HTML (error page)
 const contentType = response.headers.get('content-type');
 if (contentType && contentType.includes('text/html')) {
 throw new Error('Backend server is not running or API endpoint not found');
 }

 const data = await response.json();

 if (!response.ok) {
 throw new Error(data.error || `HTTP ${response.status}: ${response.statusText}`);
 }

 return data;
 } catch (error) {
 if (error.name === 'SyntaxError' && error.message.includes('JSON')) {
 throw new Error('Backend server is not running or returned invalid response');
 }
 throw error;
 }
 }

 // Auth methods
 async login(email, password) {
 const data = await this.request('/auth/login', {
 method: 'POST',
 body: { email, password },
 });

 if (data.token) {
 this.setToken(data.token);
 }

 return data;
 }

 async register(userData) {
 const data = await this.request('/auth/register', {
 method: 'POST',
 body: userData,
 });

 if (data.token) {
 this.setToken(data.token);
 }

 return data;
 }

 async getMe() {
 return this.request('/users/me');
 }

 logout() {
 this.clearToken();
 }

 // Check if user is authenticated
 isAuthenticated() {
 return !!this.getToken();
 }
}

export const apiClient = new ApiClient();
export default apiClient;