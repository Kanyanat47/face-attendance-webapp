(function(){const c=document.createElement("link").relList;if(c&&c.supports&&c.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))d(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const r of t.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&d(r)}).observe(document,{childList:!0,subtree:!0});function i(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function d(e){if(e.ep)return;e.ep=!0;const t=i(e);fetch(e.href,t)}})();const v=document.querySelector("#app");let a="dashboard";const n=[{name:"Kanyanat Suwan",time:"14:02:45",method:"Face (DeepFace)",status:"Success"},{name:"Arthur Oracle",time:"13:55:12",method:"Face (FaceNet)",status:"Success"},{name:"Unknown User",time:"13:40:00",method:"QR Only",status:"Pending Face"},{name:"Phukhao Oracle",time:"12:30:45",method:"Face (VGG-Face)",status:"Success"}];function l(){v.innerHTML=`
        <div class="sidebar">
            <div class="logo">
                <i class="fas fa-shield-halved"></i>
                <span>VISION HUB</span>
            </div>
            <div class="nav-item ${a==="dashboard"?"active":""}" onclick="window.setView('dashboard')">
                <i class="fas fa-chart-line"></i>
                <span>Dashboard</span>
            </div>
            <div class="nav-item ${a==="scanner"?"active":""}" onclick="window.setView('scanner')">
                <i class="fas fa-camera"></i>
                <span>AI Scanner</span>
            </div>
            <div class="nav-item ${a==="logs"?"active":""}" onclick="window.setView('logs')">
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
                <h1>${a.toUpperCase()}</h1>
                <div class="user-profile">
                    <div class="avatar"></div>
                    <span>Admin Panel</span>
                </div>
            </header>
            
            <div id="view-layer">
                ${u()}
            </div>
        </div>
    `}function u(){if(a==="dashboard")return`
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
            ${o(3)}
        `;if(a==="scanner")return`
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
        `;if(a==="logs")return o()}function o(s){return`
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
                ${(s?n.slice(0,s):n).map(i=>`
                    <tr>
                        <td>${i.name}</td>
                        <td>${i.time}</td>
                        <td>${i.method}</td>
                        <td><span class="status-badge status-success">${i.status}</span></td>
                    </tr>
                `).join("")}
            </tbody>
        </table>
    `}window.setView=s=>{a=s,l()};window.startScan=()=>{const s=document.querySelector("#scan-progress");s&&(s.style.width="100%",setTimeout(()=>{alert("AI Verification Success: Kanyanat Suwan Detected"),s.style.width="0%"},2e3))};l();
