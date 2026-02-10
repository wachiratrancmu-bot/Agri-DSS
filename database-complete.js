// AGRI-DSS COMPLETE DATABASE - FULL PRODUCTION
const CompleteDB = {
    // 12 CROPS - COMPLETE DATA
    crops: [
        {id:'rice', name:'ข้าวหอมมะลิ', icon:'🌾', cat:'ธัญพืช', yield:600, cost:13700, price:22, profit:-500, roi:-4, duration:120,
         npk:{n:60, p:30, k:30}, soil:['clay_loam','loam'], ph:{min:5.5,max:7}, water:'high'},
        {id:'corn', name:'ข้าวโพด', icon:'🌽', cat:'ธัญพืช', yield:800, cost:9500, price:12, profit:3700, roi:39, duration:90,
         npk:{n:80, p:40, k:40}, soil:['loam','sandy_loam'], ph:{min:5.5,max:7.5}, water:'moderate'},
        {id:'sugarcane', name:'อ้อย', icon:'🎋', cat:'พืชอุตสาหกรรม', yield:12000, cost:18000, price:1.5, profit:10000, roi:125, duration:365,
         npk:{n:100, p:50, k:100}, soil:['clay','loam'], ph:{min:6,max:7.5}, water:'high'},
        {id:'cassava', name:'มันสำปะหลัง', icon:'🥔', cat:'พืชหัว', yield:3500, cost:12000, price:3.5, profit:7250, roi:60, duration:300,
         npk:{n:40, p:60, k:80}, soil:['sandy_loam','loam'], ph:{min:5,max:7}, water:'low'},
        {id:'soybean', name:'ถั่วเหลือง', icon:'🫘', cat:'พืชตระกูลถั่ว', yield:300, cost:8500, price:25, profit:-1000, roi:-12, duration:90,
         npk:{n:20, p:40, k:40}, soil:['loam'], ph:{min:6,max:7}, water:'moderate'},
        {id:'peanut', name:'ถั่วลิสง', icon:'🥜', cat:'พืชตระกูลถั่ว', yield:400, cost:9000, price:30, profit:3000, roi:33, duration:100,
         npk:{n:25, p:50, k:50}, soil:['sandy_loam'], ph:{min:5.5,max:6.5}, water:'low'},
        {id:'orchid', name:'กล้วยไม้', icon:'🌸', cat:'ไม้ดอก', yield:5000, cost:125000, price:40, profit:75000, roi:60, duration:300,
         npk:{n:50, p:30, k:50}, soil:['any'], ph:{min:5.5,max:7}, water:'moderate'},
        {id:'mango', name:'มะม่วง', icon:'🥭', cat:'ไม้ผล', yield:1200, cost:67000, price:50, profit:-7000, roi:-10, duration:365,
         npk:{n:60, p:40, k:80}, soil:['loam','sandy_loam'], ph:{min:5.5,max:7.5}, water:'moderate'},
        {id:'palm', name:'ปาล์มน้ำมัน', icon:'🌴', cat:'พืชอุตสาหกรรม', yield:3000, cost:85000, price:5, profit:-70000, roi:-82, duration:365,
         npk:{n:120, p:60, k:150}, soil:['clay','loam'], ph:{min:4.5,max:7}, water:'high'},
        {id:'pineapple', name:'สับปะรด', icon:'🍍', cat:'ไม้ผล', yield:6000, cost:48500, price:12, profit:23500, roi:48, duration:420,
         npk:{n:70, p:40, k:100}, soil:['sandy_loam','loam'], ph:{min:4.5,max:6.5}, water:'moderate'},
        {id:'banana', name:'กล้วย', icon:'🍌', cat:'ไม้ผล', yield:4000, cost:35000, price:15, profit:25000, roi:71, duration:365,
         npk:{n:100, p:40, k:150}, soil:['loam','clay_loam'], ph:{min:5.5,max:7}, water:'high'},
        {id:'papaya', name:'มะละกอ', icon:'🥭', cat:'ไม้ผล', yield:8000, cost:28000, price:10, profit:52000, roi:186, duration:270,
         npk:{n:80, p:50, k:100}, soil:['loam','sandy_loam'], ph:{min:6,max:7}, water:'moderate'}
    ],

    // SOIL DATA - 5 TYPES
    soilTypes: [
        {id:'clay', name:'ดินเหนียว', color:'#92400E', 
         props:{drainage:'poor', fertility:'high', ph:6.5, om:3.5, texture:'เหนียว หนืด'},
         suitable:['rice','sugarcane','palm'], coords:[[16.85,100.24],[16.88,100.24],[16.88,100.28],[16.85,100.28]]},
        {id:'clay_loam', name:'ดินร่วนเหนียว', color:'#CA8A04',
         props:{drainage:'moderate', fertility:'high', ph:6.2, om:3.0, texture:'เหนียวปานกลาง'},
         suitable:['rice','banana','corn'], coords:[[16.80,100.25],[16.84,100.25],[16.84,100.30],[16.80,100.30]]},
        {id:'loam', name:'ดินร่วน', color:'#EAB308',
         props:{drainage:'good', fertility:'medium', ph:6.8, om:2.5, texture:'ร่วน สมดุล'},
         suitable:['corn','soybean','mango','pineapple'], coords:[[16.78,100.29],[16.82,100.29],[16.82,100.33],[16.78,100.33]]},
        {id:'sandy_loam', name:'ดินร่วนปนทราย', color:'#FCD34D',
         props:{drainage:'good', fertility:'medium', ph:6.0, om:2.0, texture:'ร่วนปนทราย'},
         suitable:['cassava','peanut','papaya'], coords:[[16.76,100.26],[16.79,100.26],[16.79,100.31],[16.76,100.31]]},
        {id:'sandy', name:'ดินทราย', color:'#FEF3C7',
         props:{drainage:'excellent', fertility:'low', ph:5.8, om:1.5, texture:'ทราย ระบายน้ำดี'},
         suitable:['cassava','peanut'], coords:[[16.74,100.28],[16.77,100.28],[16.77,100.32],[16.74,100.32]]}
    ],

    // WEATHER DATA - 7 DAYS FORECAST
    weather: [
        {day:'จันทร์', date:'11 ก.พ.', temp:32, rain:10, icon:'🌤️', condition:'แดดจัด'},
        {day:'อังคาร', date:'12 ก.พ.', temp:31, rain:20, icon:'⛅', condition:'มีเมฆบ้าง'},
        {day:'พุธ', date:'13 ก.พ.', temp:28, rain:60, icon:'🌧️', condition:'ฝนตกหนัก'},
        {day:'พฤหัสฯ', date:'14 ก.พ.', temp:29, rain:40, icon:'🌦️', condition:'ฝนฟ้าคะนอง'},
        {day:'ศุกร์', date:'15 ก.พ.', temp:30, rain:30, icon:'⛅', condition:'ฝนเล็กน้อย'},
        {day:'เสาร์', date:'16 ก.พ.', temp:33, rain:5, icon:'☀️', condition:'แดดร้อน'},
        {day:'อาทิตย์', date:'17 ก.พ.', temp:32, rain:10, icon:'🌤️', condition:'อากาศดี'}
    ],

    // CLIMATE DATA
    climate: {
        avgTemp: 28.5, avgRain: 1250, avgHumidity: 72,
        seasons: {
            hot: {months:['Mar','Apr','May'], temp:35, rain:80},
            rainy: {months:['Jun','Jul','Aug','Sep','Oct'], temp:28, rain:250},
            cool: {months:['Nov','Dec','Jan','Feb'], temp:25, rain:30}
        }
    },

    // ALERTS
    alerts: [
        {type:'danger', icon:'⚠️', title:'เตือนภัยแล้ง', msg:'พื้นที่เสี่ยงภัยแล้ง ควรเตรียมน้ำสำรอง', date:'10 ก.พ. 2568'},
        {type:'warning', icon:'🌧️', title:'ฝนตกหนัก', msg:'คาดการณ์ฝนตก 13-14 ก.พ.', date:'10 ก.พ. 2568'},
        {type:'info', icon:'💹', title:'ราคาข้าวปรับขึ้น', msg:'ราคาข้าวเปลือกขึ้น 5% เดือนนี้', date:'9 ก.พ. 2568'}
    ],

    // MARKETS
    markets: [
        {id:1, name:'ตลาดสดเทศบาล', type:'ตลาดสด', lat:16.8219, lng:100.2659, capacity:500},
        {id:2, name:'โรงสีข้าวชุมชน', type:'โรงแปรรูป', lat:16.8450, lng:100.2800, capacity:1000},
        {id:3, name:'ศูนย์รวบรวมกล้วยไม้', type:'ศูนย์รวบรวม', lat:16.7890, lng:100.3100, capacity:300},
        {id:4, name:'โรงงานน้ำมันปาล์ม', type:'โรงงาน', lat:16.9000, lng:100.2000, capacity:5000},
        {id:5, name:'โรงงานผลไม้กระป๋อง', type:'โรงงาน', lat:16.7500, lng:100.3500, capacity:2000}
    ],

    // PRICES - TODAY
    prices: [
        {crop:'rice', name:'ข้าวเปลือก', price:22, change:5, unit:'บาท/กก.'},
        {crop:'corn', name:'ข้าวโพด', price:12, change:-3, unit:'บาท/กก.'},
        {crop:'sugarcane', name:'อ้อย', price:1.5, change:2, unit:'บาท/กก.'},
        {crop:'cassava', name:'มันสำปะหลัง', price:3.5, change:8, unit:'บาท/กก.'},
        {crop:'orchid', name:'กล้วยไม้', price:40, change:0, unit:'บาท/ดอก'}
    ],

    // SUPPLY-DEMAND (Monthly - Tons)
    supplyDemand: {
        rice: {supply:45000, demand:52000, gap:-7000, trend:'up'},
        corn: {supply:12000, demand:10000, gap:2000, trend:'stable'},
        sugarcane: {supply:180000, demand:175000, gap:5000, trend:'down'},
        cassava: {supply:55000, demand:60000, gap:-5000, trend:'up'},
        orchid: {supply:150000, demand:180000, gap:-30000, trend:'up'}
    },

    // FORECAST - 6 MONTHS (Tons)
    forecast: {
        months: ['Feb','Mar','Apr','May','Jun','Jul'],
        rice: [45000, 48000, 52000, 55000, 58000, 60000],
        corn: [12000, 11000, 10000, 9000, 8500, 8000],
        sugarcane: [180000, 182000, 185000, 190000, 195000, 200000]
    },

    // PRICE TREND - 30 DAYS
    priceTrend: {
        days: Array.from({length:30}, (_,i) => i+1),
        rice: Array.from({length:30}, () => 20 + Math.random()*6),
        corn: Array.from({length:30}, () => 10 + Math.random()*4),
        orchid: Array.from({length:30}, () => 35 + Math.random()*10)
    },

    // DISTRICTS PRODUCTION
    districts: [
        {name:'เมืองพิษณุโลก', area:187532, farmers:25000, value:4.2},
        {name:'วังทอง', area:145234, farmers:18000, value:3.5},
        {name:'บางระกำ', area:132156, farmers:15000, value:2.8},
        {name:'พรหมพิราม', area:156789, farmers:20000, value:3.8},
        {name:'บางกระทุ่ม', area:98432, farmers:12000, value:1.5}
    ]
};

// FUNCTIONS
function calcSuitability(location) {
    return CompleteDB.crops.map(c => {
        let score = 100;
        const reasons = [];
        if (location.irrigation === 'none' && c.water === 'high') {
            score -= 20;
            reasons.push('ขาดระบบน้ำ (-20)');
        }
        return {crop: c, score: Math.max(0, score), reasons};
    }).sort((a,b) => b.score - a.score);
}

function calcFertilizer(cropId, area, ph, om) {
    const crop = CompleteDB.crops.find(c => c.id === cropId);
    if (!crop) return null;
    
    let nFactor = 1, pFactor = 1, kFactor = 1;
    if (ph < 6) nFactor = 1.2;
    if (om < 2) pFactor = 1.3;
    
    return {
        n: Math.round(crop.npk.n * area * nFactor),
        p: Math.round(crop.npk.p * area * pFactor),
        k: Math.round(crop.npk.k * area * kFactor),
        cost: Math.round((crop.npk.n * 15 + crop.npk.p * 20 + crop.npk.k * 12) * area)
    };
}

function formatNum(n) {
    return new Intl.NumberFormat('th-TH').format(n);
}
