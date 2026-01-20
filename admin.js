// Essence of Hope Admin Panel
// This file contains administrative functionality for the website

class AdminPanel {
    constructor() {
        this.init();
    }
    
    init() {
        this.checkAdminStatus();
        this.initEventListeners();
        this.loadDashboardData();
    }
    
    checkAdminStatus() {
        // Check if user is logged in as admin
        // In a real implementation, this would check authentication
        const isAdmin = localStorage.getItem('essenceofhope_admin') === 'true';
        
        if (!isAdmin && window.location.pathname.includes('admin')) {
            window.location.href = 'login.html';
        }
    }
    
    initEventListeners() {
        // Initialize admin-specific event listeners
        this.initSongUpload();
        this.initEventManagement();
        this.initGalleryUpload();
        this.initMemberManagement();
    }
    
    initSongUpload() {
        const uploadForm = document.getElementById('songUploadForm');
        if (uploadForm) {
            uploadForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                
                const formData = new FormData();
                formData.append('title', document.getElementById('songTitle').value);
                formData.append('artist', 'Essence of Hope');
                formData.append('genre', document.getElementById('songGenre').value);
                formData.append('language', document.getElementById('songLanguage').value);
                formData.append('audio', document.getElementById('songAudio').files[0]);
                formData.append('cover', document.getElementById('songCover').files[0]);
                
                try {
                    // In a real implementation, this would upload to a server
                    console.log('Uploading song:', formData);
                    this.showMessage('Song uploaded successfully!', 'success');
                    uploadForm.reset();
                } catch (error) {
                    this.showMessage('Upload failed: ' + error.message, 'error');
                }
            });
        }
    }
    
    initEventManagement() {
        const eventForm = document.getElementById('eventForm');
        if (eventForm) {
            eventForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                
                const eventData = {
                    title: document.getElementById('eventTitle').value,
                    date: document.getElementById('eventDate').value,
                    time: document.getElementById('eventTime').value,
                    location: document.getElementById('eventLocation').value,
                    description: document.getElementById('eventDescription').value,
                    type: document.getElementById('eventType').value
                };
                
                try {
                    // In a real implementation, this would save to a database
                    console.log('Saving event:', eventData);
                    this.showMessage('Event saved successfully!', 'success');
                    eventForm.reset();
                    this.loadEvents();
                } catch (error) {
                    this.showMessage('Save failed: ' + error.message, 'error');
                }
            });
        }
    }
    
    initGalleryUpload() {
        const galleryUpload = document.getElementById('galleryUpload');
        if (galleryUpload) {
            galleryUpload.addEventListener('change', (e) => {
                const files = e.target.files;
                if (files.length > 0) {
                    this.processGalleryUpload(files);
                }
            });
        }
    }
    
    initMemberManagement() {
        const memberForm = document.getElementById('memberForm');
        if (memberForm) {
            memberForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                
                const memberData = {
                    name: document.getElementById('memberName').value,
                    role: document.getElementById('memberRole').value,
                    bio: document.getElementById('memberBio').value,
                    joinDate: document.getElementById('memberJoinDate').value
                };
                
                try {
                    // In a real implementation, this would save to a database
                    console.log('Saving member:', memberData);
                    this.showMessage('Member saved successfully!', 'success');
                    memberForm.reset();
                    this.loadMembers();
                } catch (error) {
                    this.showMessage('Save failed: ' + error.message, 'error');
                }
            });
        }
    }
    
    async loadDashboardData() {
        try {
            // Load recent activity
            this.loadRecentActivity();
            
            // Load statistics
            this.loadStatistics();
            
            // Load upcoming events
            this.loadEvents();
            
            // Load recent uploads
            this.loadRecentUploads();
        } catch (error) {
            console.error('Failed to load dashboard data:', error);
        }
    }
    
    loadRecentActivity() {
        // In a real implementation, this would fetch from an API
        const activity = [
            { type: 'song', action: 'uploaded', title: 'New Worship Song', time: '2 hours ago' },
            { type: 'event', action: 'created', title: 'Sunday Service', time: '1 day ago' },
            { type: 'member', action: 'updated', title: 'Sarah Mwale', time: '2 days ago' },
            { type: 'gallery', action: 'uploaded', title: '5 new photos', time: '3 days ago' }
        ];
        
        const container = document.getElementById('recentActivity');
        if (container) {
            container.innerHTML = activity.map(item => `
                <div class="activity-item">
                    <div class="activity-icon">
                        <i class="fas fa-${this.getActivityIcon(item.type)}"></i>
                    </div>
                    <div class="activity-content">
                        <div class="activity-text">
                            <strong>${item.title}</strong> ${item.action}
                        </div>
                        <div class="activity-time">${item.time}</div>
                    </div>
                </div>
            `).join('');
        }
    }
    
    loadStatistics() {
        // In a real implementation, this would fetch from an API
        const stats = {
            totalSongs: 12,
            totalEvents: 8,
            totalMembers: 4,
            totalDownloads: 245,
            monthlyVisitors: 1245,
            revenue: 1250.50
        };
        
        // Update statistics display
        Object.keys(stats).forEach(key => {
            const element = document.getElementById(`stat-${key}`);
            if (element) {
                element.textContent = key.includes('revenue') 
                    ? `$${stats[key].toFixed(2)}` 
                    : stats[key];
            }
        });
    }
    
    loadEvents() {
        // In a real implementation, this would fetch from an API
        const events = [
            { id: 1, title: 'Sunday Worship', date: '2024-03-15', location: 'Faith Cathedral' },
            { id: 2, title: 'Gospel Concert', date: '2024-03-22', location: 'City Hall' },
            { id: 3, title: 'Youth Revival', date: '2024-03-29', location: 'Hope Church' }
        ];
        
        const container = document.getElementById('upcomingEvents');
        if (container) {
            container.innerHTML = events.map(event => `
                <div class="event-item">
                    <div class="event-date">${new Date(event.date).toLocaleDateString()}</div>
                    <div class="event-title">${event.title}</div>
                    <div class="event-location">${event.location}</div>
                    <div class="event-actions">
                        <button class="btn-edit" data-event-id="${event.id}">Edit</button>
                        <button class="btn-delete" data-event-id="${event.id}">Delete</button>
                    </div>
                </div>
            `).join('');
        }
    }
    
    loadRecentUploads() {
        // In a real implementation, this would fetch from an API
        const uploads = [
            { type: 'audio', name: 'King Jesus.mp3', size: '4.2 MB', date: '2024-03-10' },
            { type: 'image', name: 'group-photo.jpg', size: '2.1 MB', date: '2024-03-09' },
            { type: 'video', name: 'performance.mp4', size: '45.2 MB', date: '2024-03-08' }
        ];
        
        const container = document.getElementById('recentUploads');
        if (container) {
            container.innerHTML = uploads.map(upload => `
                <div class="upload-item">
                    <div class="upload-icon">
                        <i class="fas fa-${upload.type === 'audio' ? 'music' : upload.type === 'video' ? 'video' : 'image'}"></i>
                    </div>
                    <div class="upload-info">
                        <div class="upload-name">${upload.name}</div>
                        <div class="upload-meta">${upload.size} • ${upload.date}</div>
                    </div>
                    <div class="upload-actions">
                        <button class="btn-view">View</button>
                        <button class="btn-delete">Delete</button>
                    </div>
                </div>
            `).join('');
        }
    }
    
    getActivityIcon(type) {
        const icons = {
            song: 'music',
            event: 'calendar',
            member: 'user',
            gallery: 'images',
            download: 'download',
            revenue: 'dollar-sign'
        };
        return icons[type] || 'circle';
    }
    
    showMessage(message, type = 'info') {
        // Create message element
        const messageEl = document.createElement('div');
        messageEl.className = `admin-message admin-message-${type}`;
        messageEl.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
            <button class="message-close">&times;</button>
        `;
        
        // Add styles
        messageEl.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 25px;
            border-radius: 8px;
            display: flex;
            align-items: center;
            gap: 10px;
            z-index: 10000;
            animation: slideInRight 0.3s ease;
            max-width: 400px;
            ${type === 'success' ? 'background: #d4edda; color: #155724; border: 1px solid #c3e6cb;' : 
              type === 'error' ? 'background: #f8d7da; color: #721c24; border: 1px solid #f5c6cb;' : 
              'background: #d1ecf1; color: #0c5460; border: 1px solid #bee5eb;'}
        `;
        
        // Add close button functionality
        messageEl.querySelector('.message-close').addEventListener('click', () => {
            messageEl.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => messageEl.remove(), 300);
        });
        
        document.body.appendChild(messageEl);
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (messageEl.parentNode) {
                messageEl.style.animation = 'slideOutRight 0.3s ease';
                setTimeout(() => messageEl.remove(), 300);
            }
        }, 5000);
    }
    
    async processGalleryUpload(files) {
        const progressBar = document.getElementById('uploadProgress');
        const progressText = document.getElementById('uploadProgressText');
        
        if (progressBar && progressText) {
            progressBar.style.width = '0%';
            progressText.textContent = 'Starting upload...';
        }
        
        // Simulate upload progress
        for (let i = 0; i <= 100; i += 10) {
            await new Promise(resolve => setTimeout(resolve, 200));
            
            if (progressBar) {
                progressBar.style.width = `${i}%`;
            }
            if (progressText) {
                progressText.textContent = `Uploading... ${i}%`;
            }
        }
        
        if (progressText) {
            progressText.textContent = 'Upload complete! Processing images...';
        }
        
        // Simulate processing
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        this.showMessage(`${files.length} images uploaded successfully!`, 'success');
        
        if (progressBar && progressText) {
            progressBar.style.width = '0%';
            progressText.textContent = 'Ready for upload';
        }
    }
    
    // Utility functions
    formatDate(date) {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }
    
    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }
}

// Initialize admin panel when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Check if we're on an admin page
    if (window.location.pathname.includes('admin') || document.querySelector('.admin-panel')) {
        window.adminPanel = new AdminPanel();
    }
});

// Export for use in other files
window.AdminPanel = AdminPanel;