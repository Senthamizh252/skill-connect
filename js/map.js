// Google Maps Integration

class MapManager {
    constructor() {
        this.map = null;
        this.markers = [];
        this.jobs = [];
    }

    // Initialize map
    initMap(containerId, center = { lat: 28.6139, lng: 77.2090 }) { // Default to Delhi
        const container = document.getElementById(containerId);
        
        if (!container) {
            console.error('Map container not found');
            return;
        }

        // Check if Google Maps is loaded
        if (typeof google === 'undefined' || !google.maps) {
            console.error('Google Maps API not loaded');
            this.showMapError(container);
            return;
        }

        this.map = new google.maps.Map(container, {
            zoom: 12,
            center: center,
            mapTypeControl: true,
            streetViewControl: true,
            fullscreenControl: true
        });

        // Load jobs from storage
        this.loadJobs();
        
        return this.map;
    }

    // Show error if map fails to load
    showMapError(container) {
        container.innerHTML = `
            <div class="map-error">
                <h3>Map Loading Error</h3>
                <p>Please ensure Google Maps API key is configured correctly.</p>
                <p>For now, you can see job listings below:</p>
            </div>
        `;
    }

    // Load jobs from storage
    loadJobs() {
        this.jobs = storageManager.getJobs();
        this.updateMarkers();
    }

    // Add marker for a job
    addMarker(job) {
        if (!this.map || !job.location || !job.location.lat || !job.location.lng) {
            return;
        }

        const position = {
            lat: parseFloat(job.location.lat),
            lng: parseFloat(job.location.lng)
        };

        const marker = new google.maps.Marker({
            position: position,
            map: this.map,
            title: job.title || 'Job Available',
            icon: {
                path: google.maps.SymbolPath.CIRCLE,
                scale: 8,
                fillColor: '#FF0000',
                fillOpacity: 1,
                strokeColor: '#FFFFFF',
                strokeWeight: 2
            }
        });

        // Add info window
        const infoWindow = new google.maps.InfoWindow({
            content: this.createInfoWindowContent(job)
        });

        marker.addListener('click', () => {
            infoWindow.open(this.map, marker);
        });

        this.markers.push(marker);
        return marker;
    }

    // Create info window content
    createInfoWindowContent(job) {
        return `
            <div class="job-info-window">
                <h3>${job.title || 'Job Opportunity'}</h3>
                <p><strong>Type:</strong> ${job.type || 'N/A'}</p>
                <p><strong>Location:</strong> ${job.address || 'N/A'}</p>
                <p><strong>Mode:</strong> ${job.hiringMode || 'N/A'}</p>
                ${job.description ? `<p>${job.description.substring(0, 100)}...</p>` : ''}
                <button onclick="viewJobDetails('${job.id}')">View Details</button>
            </div>
        `;
    }

    // Update all markers
    updateMarkers() {
        // Clear existing markers
        this.clearMarkers();

        // Add markers for each job
        this.jobs.forEach(job => {
            this.addMarker(job);
        });

        // Fit bounds to show all markers
        if (this.markers.length > 0) {
            const bounds = new google.maps.LatLngBounds();
            this.markers.forEach(marker => {
                bounds.extend(marker.getPosition());
            });
            this.map.fitBounds(bounds);
        }
    }

    // Clear all markers
    clearMarkers() {
        this.markers.forEach(marker => {
            marker.setMap(null);
        });
        this.markers = [];
    }

    // Search and filter jobs
    filterJobs(keyword, jobType, location) {
        let filtered = [...this.jobs];

        if (keyword) {
            filtered = filtered.filter(job => 
                (job.title && job.title.toLowerCase().includes(keyword.toLowerCase())) ||
                (job.description && job.description.toLowerCase().includes(keyword.toLowerCase()))
            );
        }

        if (jobType) {
            filtered = filtered.filter(job => job.type === jobType);
        }

        if (location) {
            filtered = filtered.filter(job => 
                (job.address && job.address.toLowerCase().includes(location.toLowerCase())) ||
                (job.location && job.location.address && job.location.address.toLowerCase().includes(location.toLowerCase()))
            );
        }

        // Update markers with filtered jobs
        this.jobs = filtered;
        this.updateMarkers();
        
        return filtered;
    }

    // Geocode address to coordinates
    geocodeAddress(address, callback) {
        if (typeof google === 'undefined' || !google.maps) {
            callback(null, null);
            return;
        }

        const geocoder = new google.maps.Geocoder();
        geocoder.geocode({ address: address }, (results, status) => {
            if (status === 'OK' && results[0]) {
                const location = results[0].geometry.location;
                callback(location.lat(), location.lng());
            } else {
                callback(null, null);
            }
        });
    }
}

// Global function for viewing job details
function viewJobDetails(jobId) {
    window.location.href = `job-details.html?id=${jobId}`;
}

// Initialize map manager
const mapManager = new MapManager();




















