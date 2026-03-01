import './style.css'

const app = document.querySelector('#app')

// State
let currentView = 'dashboard'
const logs = [
    { name: 'Kanyanat Suwan', time: '14:02:45', method: 'Face (DeepFace)', status: 'Success' },
    { name: 'Arthur Oracle', time: '13:55:12', method: 'Face (FaceNet)', status: 'Success' },
    { name: 'Unknown User', time: '13:40:00', method: 'QR Only', status: 'Pending Face' },
    { name: 'Phukhao Oracle', time: '12:30:45', method: 'Face (VGG-Face)', status: 'Success' },
]

function render() {
    app.innerHTML = `
        <div class="sidebar">
            <div class="logo">
                <i class="fas fa-shield-halved"></i>
                <span>VISION HUB</span>
            </div>
            <div class="nav-item ${currentView === 'dashboard' ? 'active' : ''}" onclick="window.setView('dashboard')">
                <i class="fas fa-chart-line"></i>
                <span>Dashboard</span>
            </div>
            <div class="nav-item ${currentView === 'scanner' ? 'active' : ''}" onclick="window.setView('scanner')">
                <i class="fas fa-camera"></i>
                <span>AI Scanner</span>
            </div>
            <div class="nav-item ${currentView === 'logs' ? 'active' : ''}" onclick="window.setView('logs')">
                <i class="fas fa-list-check"></i>
                <span>Attendance Logs</span>
            </div>
            <div style="margin-top: auto;">
                <div class="nav-item">
                    <i class="fas fa-gear"></i>
                    <span>Settings</span>
                </div>
            </div>
        </div>
        
        <div class="main-content">
            <header>
                <h1>${currentView.toUpperCase()}</h1>
                <div class="user-profile">
                    <div class="avatar"></div>
                    <span>Admin Panel</span>
                </div>
            </header>
            
            <div id="view-layer">
                ${renderView()}
            </div>
        </div>
    `
}

function renderView() {
    if (currentView === 'dashboard') {
        return `
            <div class="stats-grid">
                <div class="card">
                    <div class="card-title">Total Attendance Today</div>
                    <div class="card-value">1,245</div>
                </div>
                <div class="card">
                    <div class="card-title">AI Success Rate</div>
                    <div class="card-value" style="color: var(--success)">98.2%</div>
                </div>
                <div class="card">
                    <div class="card-title">Active Devices</div>
                    <div class="card-value">12</div>
                </div>
            </div>
            
            <h2 style="margin-bottom: 1.5rem">Recent Activity</h2>
            ${renderLogs(3)}
        `
    }

    if (currentView === 'scanner') {
        return `
            <div class="scanner-container">
                <div class="video-portal">
                    <div class="ai-overlay"></div>
                    <div class="scan-progress" id="scan-progress"></div>
                    <div style="position: absolute; bottom: 20px; width: 100%; text-align: center; color: var(--primary);">
                        <i class="fas fa-circle-notch fa-spin"></i> MODEL: FACENET v7.2 INITIALIZED
                    </div>
                </div>
                <div style="margin-top: 2rem; text-align: center;">
                    <button class="card" onclick="startScan()" style="padding: 1rem 3rem; cursor: pointer;">
                        INITIATE AI SCAN
                    </button>
                </div>
            </div>
        `
    }

    if (currentView === 'logs') {
        return renderLogs()
    }
}

function renderLogs(limit) {
    const data = limit ? logs.slice(0, limit) : logs
    return `
        <table class="data-table">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Time</th>
                    <th>Method</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                ${data.map(log => `
                    <tr>
                        <td>${log.name}</td>
                        <td>${log.time}</td>
                        <td>${log.method}</td>
                        <td><span class="status-badge status-success">${log.status}</span></td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `
}

window.setView = (view) => {
    currentView = view
    render()
}

window.startScan = () => {
    const bar = document.querySelector('#scan-progress')
    if (bar) {
        bar.style.width = '100%'
        setTimeout(() => {
            alert('AI Verification Success: Kanyanat Suwan Detected')
            bar.style.width = '0%'
        }, 2000)
    }
}

render()
