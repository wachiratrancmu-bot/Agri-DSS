// AGRI-DSS COMPLETE APPLICATION
class CompleteSystem {
    constructor() {
        this.role = 'farmer';
        this.maps = {};
        this.charts = {};
        this.init();
    }

    init() {
        setTimeout(() => {
            document.getElementById('loading').classList.add('hidden');
        }, 1000);

        // Role switcher
        document.querySelectorAll('.role-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.role-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.role = btn.dataset.role;
                this.switchRole(this.role);
            });
        });

        this.switchRole('farmer');
        this.renderFarmerDashboard();
    }

    switchRole(role) {
        document.getElementById('currentRole').textContent = 
            role === 'farmer' ? 'เกษตรกร' : role === 'government' ? 'ภาครัฐ' : 'ภาคเอกชน';
        
        // Hide all dashboards
        document.querySelectorAll('.dashboard').forEach(d => d.classList.remove('active'));
        
        // Show selected dashboard
        const dashboardMap = {
            farmer: 'farmerDashboard',
            government: 'governmentDashboard',
            business: 'businessDashboard'
        };
        document.getElementById(dashboardMap[role]).classList.add('active');

        // Render menu
        this.renderMenu(role);

        // Render dashboard
        if (role === 'farmer') this.renderFarmerDashboard();
        if (role === 'government') this.renderGovernmentDashboard();
        if (role === 'business') this.renderBusinessDashboard();
    }

    renderMenu(role) {
        const menus = {
            farmer: [
                {icon:'🏠', label:'แดชบอร์ด', page:'farmerDashboard'},
                {icon:'🗺️', label:'ประเมินพื้นที่', page:'suitabilityPage'},
                {icon:'🧪', label:'คำนวณปุ๋ย', page:'fertilizerPage'},
                {icon:'🌾', label:'ฐานข้อมูลพืช', page:'cropsPage'},
                {icon:'🏜️', label:'ข้อมูลดิน', page:'soilPage'}
            ],
            government: [
                {icon:'🏠', label:'แดชบอร์ด', page:'governmentDashboard'},
                {icon:'📊', label:'สถิติจังหวัด', page:'statsPage'},
                {icon:'🗺️', label:'แผนที่เกษตร', page:'mapPage'},
                {icon:'📈', label:'รายงาน', page:'reportPage'}
            ],
            business: [
                {icon:'🏠', label:'แดชบอร์ด', page:'businessDashboard'},
                {icon:'📊', label:'อุปสงค์-อุปทาน', page:'sdPage'},
                {icon:'💹', label:'แนวโน้มราคา', page:'pricePage'},
                {icon:'📈', label:'คาดการณ์', page:'forecastPage'}
            ]
        };

        const html = menus[role].map(m => `
            <a href="#" class="nav-link ${m.page === role+'Dashboard' ? 'active' : ''}" 
               onclick="system.showPage('${m.page}'); return false;">
                <span>${m.icon}</span>
                <span>${m.label}</span>
            </a>
        `).join('');

        document.getElementById('sidebarMenu').innerHTML = html;
    }

    showPage(pageId) {
        document.querySelectorAll('.dashboard, .page').forEach(p => p.classList.remove('active'));
        document.getElementById(pageId).classList.add('active');
        
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        event.target.closest('.nav-link').classList.add('active');
    }

    // === FARMER DASHBOARD ===
    renderFarmerDashboard() {
        // Weather
        const weatherHTML = CompleteDB.weather.map(w => `
            <div class="weather-day">
                <div class="icon">${w.icon}</div>
                <strong>${w.day}</strong>
                <div class="temp">${w.temp}°C</div>
                <small>${w.rain}% ฝน</small>
            </div>
        `).join('');
        document.getElementById('weatherForecast').innerHTML = weatherHTML;

        // Alerts
        const alertsHTML = CompleteDB.alerts.map(a => `
            <div class="alert-item ${a.type}">
                <div style="display:flex; gap:0.5rem;">
                    <span style="font-size:1.5rem;">${a.icon}</span>
                    <div>
                        <strong>${a.title}</strong>
                        <p style="font-size:0.875rem; margin-top:0.25rem;">${a.msg}</p>
                        <small style="color:var(--text-light);">${a.date}</small>
                    </div>
                </div>
            </div>
        `).join('');
        document.getElementById('farmerAlertsList').innerHTML = alertsHTML;

        // Recommended Crops
        const topCrops = CompleteDB.crops.slice(0, 6);
        const recHTML = topCrops.map(c => `
            <div class="recommend-item" onclick="system.showCropDetail('${c.id}')">
                <div class="icon">${c.icon}</div>
                <h4>${c.name}</h4>
                <div class="score">95</div>
                <small>คะแนนความเหมาะสม</small>
            </div>
        `).join('');
        document.getElementById('recommendedCrops').innerHTML = recHTML;

        // Today Prices
        const pricesHTML = CompleteDB.prices.map(p => `
            <div style="display:flex; justify-content:space-between; padding:0.75rem; background:var(--bg); border-radius:8px; margin-bottom:0.5rem;">
                <div>
                    <strong>${p.name}</strong>
                    <div style="font-size:0.875rem; color:var(--text-light);">${p.unit}</div>
                </div>
                <div style="text-align:right;">
                    <div style="font-size:1.25rem; font-weight:700;">${p.price}</div>
                    <div style="font-size:0.875rem; color:${p.change >= 0 ? 'var(--secondary)' : 'var(--danger)'};">
                        ${p.change >= 0 ? '▲' : '▼'} ${Math.abs(p.change)}%
                    </div>
                </div>
            </div>
        `).join('');
        document.getElementById('todayPrices').innerHTML = pricesHTML;

        // Farm Map
        if (!this.maps.farm) {
            this.maps.farm = L.map('farmMap').setView([16.8219, 100.2659], 12);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(this.maps.farm);
            L.marker([16.8219, 100.2659]).addTo(this.maps.farm)
                .bindPopup('<strong>แปลงของฉัน</strong><br>15.5 ไร่');
        }
    }

    // === GOVERNMENT DASHBOARD ===
    renderGovernmentDashboard() {
        // Area Chart
        if (this.charts.govArea) this.charts.govArea.destroy();
        const ctx1 = document.getElementById('govAreaChart').getContext('2d');
        this.charts.govArea = new Chart(ctx1, {
            type: 'doughnut',
            data: {
                labels: CompleteDB.crops.slice(0,5).map(c => c.name),
                datasets: [{
                    data: [35, 25, 20, 12, 8],
                    backgroundColor: ['#3B82F6','#10B981','#F59E0B','#EF4444','#8B5CF6']
                }]
            },
            options: {responsive: true, maintainAspectRatio: false}
        });

        // Value Chart
        if (this.charts.govValue) this.charts.govValue.destroy();
        const ctx2 = document.getElementById('govValueChart').getContext('2d');
        this.charts.govValue = new Chart(ctx2, {
            type: 'bar',
            data: {
                labels: CompleteDB.districts.map(d => d.name),
                datasets: [{
                    label: 'มูลค่า (พันล้าน)',
                    data: CompleteDB.districts.map(d => d.value),
                    backgroundColor: '#3B82F6'
                }]
            },
            options: {responsive: true, maintainAspectRatio: false}
        });

        // Map
        if (!this.maps.gov) {
            this.maps.gov = L.map('govMap').setView([16.8219, 100.2659], 10);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(this.maps.gov);
            CompleteDB.districts.forEach(d => {
                L.circle([16.8219 + Math.random()*0.5, 100.2659 + Math.random()*0.5], {
                    radius: d.area / 10, color: '#10B981', fillOpacity: 0.3
                }).addTo(this.maps.gov).bindPopup(`<strong>${d.name}</strong><br>${formatNum(d.area)} ไร่`);
            });
        }
    }

    // === BUSINESS DASHBOARD ===
    renderBusinessDashboard() {
        // Supply-Demand Chart
        if (this.charts.bizSD) this.charts.bizSD.destroy();
        const ctx1 = document.getElementById('bizSupplyDemandChart').getContext('2d');
        const crops = ['rice','corn','sugarcane','cassava','orchid'];
        this.charts.bizSD = new Chart(ctx1, {
            type: 'bar',
            data: {
                labels: crops.map(c => CompleteDB.crops.find(cr => cr.id === c).name),
                datasets: [
                    {label: 'อุปทาน', data: crops.map(c => CompleteDB.supplyDemand[c].supply/1000), backgroundColor: '#3B82F6'},
                    {label: 'อุปสงค์', data: crops.map(c => CompleteDB.supplyDemand[c].demand/1000), backgroundColor: '#10B981'}
                ]
            },
            options: {responsive: true, maintainAspectRatio: false}
        });

        // Price Trend
        if (this.charts.bizPrice) this.charts.bizPrice.destroy();
        const ctx2 = document.getElementById('bizPriceTrendChart').getContext('2d');
        this.charts.bizPrice = new Chart(ctx2, {
            type: 'line',
            data: {
                labels: CompleteDB.priceTrend.days,
                datasets: [
                    {label: 'ข้าว', data: CompleteDB.priceTrend.rice, borderColor: '#3B82F6', tension: 0.4},
                    {label: 'ข้าวโพด', data: CompleteDB.priceTrend.corn, borderColor: '#F59E0B', tension: 0.4}
                ]
            },
            options: {responsive: true, maintainAspectRatio: false}
        });

        // Forecast
        if (this.charts.bizForecast) this.charts.bizForecast.destroy();
        const ctx3 = document.getElementById('bizForecastChart').getContext('2d');
        this.charts.bizForecast = new Chart(ctx3, {
            type: 'line',
            data: {
                labels: CompleteDB.forecast.months,
                datasets: [
                    {label: 'ข้าว', data: CompleteDB.forecast.rice.map(v => v/1000), borderColor: '#3B82F6'},
                    {label: 'อ้อย', data: CompleteDB.forecast.sugarcane.map(v => v/1000), borderColor: '#10B981'}
                ]
            },
            options: {responsive: true, maintainAspectRatio: false}
        });
    }

    // === MODULES ===
    analyzeSuitability() {
        const lat = +document.getElementById('lat').value;
        const lng = +document.getElementById('lng').value;
        const irrigation = document.getElementById('irrigation').value;
        
        const results = calcSuitability({lat, lng, irrigation});
        
        document.getElementById('suitabilityResults').classList.remove('hidden');
        
        if (!this.maps.suit) {
            this.maps.suit = L.map('suitMap').setView([lat, lng], 12);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(this.maps.suit);
            CompleteDB.soilTypes.forEach(s => {
                L.polygon(s.coords, {color: s.color, fillOpacity: 0.2})
                    .addTo(this.maps.suit).bindPopup(s.name);
            });
        }
        L.marker([lat, lng]).addTo(this.maps.suit).bindPopup('พื้นที่เป้าหมาย');
        
        const html = results.map((r,i) => `
            <div class="ranking-item" onclick="system.showCropDetail('${r.crop.id}')">
                <div style="width:48px; height:48px; background:linear-gradient(135deg,var(--primary),#3B82F6); 
                     color:white; border-radius:50%; display:flex; align-items:center; justify-content:center;
                     font-size:1.5rem; font-weight:700;">${i+1}</div>
                <div style="flex:1;">
                    <h4>${r.crop.icon} ${r.crop.name}</h4>
                    <p style="font-size:0.875rem; color:var(--text-light);">${r.crop.cat}</p>
                </div>
                <div style="text-align:right;">
                    <div style="font-size:2.5rem; font-weight:800; background:linear-gradient(135deg,var(--secondary),#10B981);
                         -webkit-background-clip:text; -webkit-text-fill-color:transparent;">${r.score}</div>
                    <small>คะแนน</small>
                </div>
            </div>
        `).join('');
        document.getElementById('rankings').innerHTML = html;
    }

    reset() {
        document.getElementById('suitabilityResults').classList.add('hidden');
    }

    calcFertilizer() {
        const cropId = document.getElementById('fertCrop').value;
        const area = +document.getElementById('fertArea').value;
        const ph = +document.getElementById('fertPH').value;
        const om = +document.getElementById('fertOM').value;
        
        if (!cropId || !area) return;
        
        const result = calcFertilizer(cropId, area, ph, om);
        
        document.getElementById('fertResults').innerHTML = `
            <div style="display:grid; gap:1rem;">
                <div style="padding:1.5rem; background:var(--bg); border-radius:12px;">
                    <h4 style="color:var(--primary); margin-bottom:1rem;">ปริมาณปุ๋ย NPK</h4>
                    <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:1rem;">
                        <div style="text-align:center;">
                            <div style="font-size:2rem; font-weight:800; color:#3B82F6;">${result.n}</div>
                            <small>กก. N</small>
                        </div>
                        <div style="text-align:center;">
                            <div style="font-size:2rem; font-weight:800; color:#10B981;">${result.p}</div>
                            <small>กก. P</small>
                        </div>
                        <div style="text-align:center;">
                            <div style="font-size:2rem; font-weight:800; color:#F59E0B;">${result.k}</div>
                            <small>กก. K</small>
                        </div>
                    </div>
                </div>
                <div style="padding:1.5rem; background:linear-gradient(135deg,var(--secondary),#10B981); 
                     color:white; border-radius:12px; text-align:center;">
                    <small style="opacity:0.9;">ต้นทุนปุ๋ยโดยประมาณ</small>
                    <div style="font-size:2.5rem; font-weight:800; margin-top:0.5rem;">${formatNum(result.cost)} ฿</div>
                </div>
            </div>
        `;
    }

    showCropDetail(id) {
        const c = CompleteDB.crops.find(cr => cr.id === id);
        if (!c) return;
        
        document.getElementById('modalBody').innerHTML = `
            <div style="text-align:center; padding:2rem; background:linear-gradient(135deg,var(--primary),#3B82F6); 
                 color:white; border-radius:12px; margin-bottom:1.5rem;">
                <div style="font-size:4rem;">${c.icon}</div>
                <h2>${c.name}</h2>
                <p>${c.cat}</p>
            </div>
            <h3>ข้อมูลการผลิต</h3>
            <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:1rem; margin:1rem 0;">
                <div><strong>ระยะเวลา:</strong> ${c.duration} วัน</div>
                <div><strong>ผลผลิต:</strong> ${formatNum(c.yield)} กก./ไร่</div>
                <div><strong>ต้นทุน:</strong> ${formatNum(c.cost)} ฿/ไร่</div>
                <div><strong>กำไร:</strong> ${formatNum(c.profit)} ฿/ไร่</div>
            </div>
            <h3 style="margin-top:1.5rem;">ความต้องการปุ๋ย NPK</h3>
            <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:1rem; margin-top:1rem;">
                <div style="text-align:center; padding:1rem; background:var(--bg); border-radius:8px;">
                    <div style="font-size:1.5rem; font-weight:700; color:#3B82F6;">${c.npk.n}</div>
                    <small>N (กก./ไร่)</small>
                </div>
                <div style="text-align:center; padding:1rem; background:var(--bg); border-radius:8px;">
                    <div style="font-size:1.5rem; font-weight:700; color:#10B981;">${c.npk.p}</div>
                    <small>P (กก./ไร่)</small>
                </div>
                <div style="text-align:center; padding:1rem; background:var(--bg); border-radius:8px;">
                    <div style="font-size:1.5rem; font-weight:700; color:#F59E0B;">${c.npk.k}</div>
                    <small>K (กก./ไร่)</small>
                </div>
            </div>
        `;
        document.getElementById('modal').classList.add('active');
    }

    closeModal() {
        document.getElementById('modal').classList.remove('active');
    }

    showHelp() {
        alert('คู่มือการใช้งาน Agri-DSS Complete\n\n- เลือกบทบาทจากด้านบน\n- เลือกเมนูจาก Sidebar\n- ใช้ฟีเจอร์ต่างๆ ตามต้องการ');
    }
}

const system = new CompleteSystem();

// Populate selects
window.addEventListener('DOMContentLoaded', () => {
    const fertCrop = document.getElementById('fertCrop');
    if (fertCrop) {
        CompleteDB.crops.forEach(c => {
            const opt = document.createElement('option');
            opt.value = c.id;
            opt.textContent = `${c.icon} ${c.name}`;
            fertCrop.appendChild(opt);
        });
    }

    // Render crops grid
    const cropsGrid = document.getElementById('cropsGrid');
    if (cropsGrid) {
        cropsGrid.innerHTML = CompleteDB.crops.map(c => `
            <div class="crop-card" onclick="system.showCropDetail('${c.id}')">
                <div class="crop-header">${c.icon}</div>
                <div class="crop-body">
                    <h3>${c.name}</h3>
                    <p class="crop-category">${c.cat}</p>
                    <div class="crop-stats">
                        <div><small>ผลผลิต</small><strong>${formatNum(c.yield)}</strong></div>
                        <div><small>กำไร</small><strong>${formatNum(c.profit)}</strong></div>
                        <div><small>ROI</small><strong>${c.roi}%</strong></div>
                    </div>
                    <button class="btn btn-primary" style="width:100%; margin-top:1rem;">ดูรายละเอียด</button>
                </div>
            </div>
        `).join('');
    }

    // Render soil data
    const soilDetails = document.getElementById('soilDetails');
    if (soilDetails) {
        soilDetails.innerHTML = CompleteDB.soilTypes.map(s => `
            <div class="card">
                <div class="card-header" style="background:${s.color}; color:white;">
                    <h3>${s.name}</h3>
                </div>
                <div class="card-body">
                    <p><strong>การระบายน้ำ:</strong> ${s.props.drainage}</p>
                    <p><strong>ความอุดมสมบูรณ์:</strong> ${s.props.fertility}</p>
                    <p><strong>pH:</strong> ${s.props.ph}</p>
                    <p><strong>อินทรียวัตถุ:</strong> ${s.props.om}%</p>
                    <p><strong>พืชที่เหมาะสม:</strong> ${s.suitable.join(', ')}</p>
                </div>
            </div>
        `).join('');
    }

    // Soil Map
    const soilMapEl = document.getElementById('soilMap');
    if (soilMapEl && !system.maps.soil) {
        system.maps.soil = L.map('soilMap').setView([16.8219, 100.2659], 11);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(system.maps.soil);
        CompleteDB.soilTypes.forEach(s => {
            L.polygon(s.coords, {color: s.color, fillColor: s.color, fillOpacity: 0.4})
                .addTo(system.maps.soil).bindPopup(`<strong>${s.name}</strong><br>pH: ${s.props.ph}`);
        });
    }
});
