(function() {
    'use strict';
    const countyData = [
        { county: 'Nairobi', ruto: 320000, raila: 480000, wajackoyah: 22000, mwau: 8000, total: 830000, winner: 'Raila' },
        { county: 'Kiambu', ruto: 420000, raila: 280000, wajackoyah: 15000, mwau: 5000, total: 720000, winner: 'Ruto' },
        { county: 'Nakuru', ruto: 350000, raila: 210000, wajackoyah: 12000, mwau: 4000, total: 576000, winner: 'Ruto' },
        { county: 'Kisumu', ruto: 45000, raila: 380000, wajackoyah: 9000, mwau: 2000, total: 436000, winner: 'Raila' },
        { county: 'Mombasa', ruto: 120000, raila: 180000, wajackoyah: 8000, mwau: 3000, total: 311000, winner: 'Raila' },
        { county: 'Uasin Gishu', ruto: 280000, raila: 70000, wajackoyah: 5000, mwau: 1500, total: 356500, winner: 'Ruto' },
        { county: 'Meru', ruto: 220000, raila: 90000, wajackoyah: 6000, mwau: 2000, total: 318000, winner: 'Ruto' },
        { county: 'Kakamega', ruto: 140000, raila: 250000, wajackoyah: 10000, mwau: 3000, total: 403000, winner: 'Raila' },
        { county: 'Bungoma', ruto: 160000, raila: 200000, wajackoyah: 8000, mwau: 2000, total: 370000, winner: 'Raila' },
        { county: 'Machakos', ruto: 180000, raila: 200000, wajackoyah: 11000, mwau: 4000, total: 395000, winner: 'Raila' },
        { county: 'Nyeri', ruto: 260000, raila: 80000, wajackoyah: 6000, mwau: 2000, total: 348000, winner: 'Ruto' },
        { county: 'Kilifi', ruto: 70000, raila: 160000, wajackoyah: 7000, mwau: 2000, total: 239000, winner: 'Raila' }
    ];
    const regionMapData = {
        'Nairobi':    { region: 'Nairobi',     ruto: 38, raila: 58 },
        'Kiambu':     { region: 'Central',     ruto: 58, raila: 39 },
        'Nakuru':     { region: 'Rift Valley', ruto: 61, raila: 36 },
        'Kisumu':     { region: 'Nyanza',      ruto: 10, raila: 87 },
        'Mombasa':    { region: 'Coast',       ruto: 38, raila: 58 },
        'Uasin Gishu':{ region: 'Rift Valley', ruto: 78, raila: 20 },
        'Meru':       { region: 'Eastern',     ruto: 69, raila: 28 },
        'Kakamega':   { region: 'Western',     ruto: 35, raila: 62 },
        'Bungoma':    { region: 'Western',     ruto: 43, raila: 54 },
        'Machakos':   { region: 'Eastern',     ruto: 46, raila: 51 },
        'Nyeri':      { region: 'Central',     ruto: 75, raila: 23 },
        'Kilifi':     { region: 'Coast',       ruto: 29, raila: 67 }
    };
    const totals = { ruto: 0, raila: 0, wajackoyah: 0, mwau: 0, total: 0 };
    countyData.forEach(d => {
        totals.ruto += d.ruto;
        totals.raila += d.raila;
        totals.wajackoyah += d.wajackoyah;
        totals.mwau += d.mwau;
        totals.total += d.total;
    });
    const ctxCandidate = document.getElementById('candidateChart').getContext('2d');
    const ctxRegion = document.getElementById('regionChart').getContext('2d');
    const tableBody = document.getElementById('tableBody');
    const regionMapEl = document.getElementById('regionMap');
    const regionFilter = document.getElementById('regionFilter');
    const yearFilter = document.getElementById('yearFilter');
    const applyBtn = document.getElementById('applyFilter');
    const resetBtn = document.getElementById('resetFilter');
    let candidateChart = new Chart(ctxCandidate, {
        type: 'bar',
        data: {
            labels: ['William Ruto (UDA)', 'Raila Odinga (AZIMIO)', 'George Wajackoyah', 'Mwau Mwangi'],
            datasets: [{
                label: 'Votes (Millions)',
                data: [
                    (totals.ruto / 1e6).toFixed(2),
                    (totals.raila / 1e6).toFixed(2),
                    (totals.wajackoyah / 1e6).toFixed(2),
                    (totals.mwau / 1e6).toFixed(2)
                ],
                backgroundColor: ['#BB181E', '#1a5276', '#d4a017', '#6c757d'],
                borderRadius: 6,
                borderSkipped: false,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: { callback: v => v + 'M' }
                }
            }
        }
    });
    const regionAgg = {};
    countyData.forEach(d => {
        const reg = regionMapData[d.county]?.region || 'Other';
        if (!regionAgg[reg]) regionAgg[reg] = 0;
        regionAgg[reg] += d.total;
    });
    const regionLabels = Object.keys(regionAgg);
    const regionValues = Object.values(regionAgg);
    const regionColors = ['#BB181E', '#1a5276', '#d4a017', '#006600', '#6c757d', '#8e44ad', '#e67e22'];

    let regionChart = new Chart(ctxRegion, {
        type: 'pie',
        data: {
            labels: regionLabels,
            datasets: [{
                data: regionValues,
                backgroundColor: regionColors.slice(0, regionLabels.length),
                borderWidth: 2,
                borderColor: '#fff',
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { boxWidth: 12, font: { size: 11 } }
                }
            }
        }
    });
    function renderTable(data) {
        tableBody.innerHTML = '';
        const sorted = [...data].sort((a, b) => b.total - a.total);
        sorted.forEach(d => {
            const tr = document.createElement('tr');
            const winnerClass = d.winner === 'Ruto' ? 'kenya-kwanza' : 'azimio';
            tr.innerHTML = `
                <td><strong>${d.county}</strong></td>
                <td>${d.ruto.toLocaleString()}</td>
                <td>${d.raila.toLocaleString()}</td>
                <td>${d.wajackoyah.toLocaleString()}</td>
                <td>${d.mwau.toLocaleString()}</td>
                <td><strong>${d.total.toLocaleString()}</strong></td>
                <td><span class="party-badge ${winnerClass}">${d.winner}</span></td>
            `;
            tableBody.appendChild(tr);
        });
    }
    renderTable(countyData);
    function renderRegionMap() {
        regionMapEl.innerHTML = '';
        const regions = {};
        countyData.forEach(d => {
            const reg = regionMapData[d.county]?.region || 'Other';
            if (!regions[reg]) regions[reg] = [];
            regions[reg].push(d);
        });

        Object.keys(regions).forEach(reg => {
            const counties = regions[reg];
            const totalVotes = counties.reduce((sum, c) => sum + c.total, 0);
            const rutoVotes = counties.reduce((sum, c) => sum + c.ruto, 0);
            const railaVotes = counties.reduce((sum, c) => sum + c.raila, 0);
            const pctRuto = totalVotes ? ((rutoVotes / totalVotes) * 100).toFixed(0) : 0;
            const pctRaila = totalVotes ? ((railaVotes / totalVotes) * 100).toFixed(0) : 0;
            const leader = pctRuto >= pctRaila ? 'Ruto' : 'Raila';
            const fillClass = leader === 'Ruto' ? 'red' : 'green';

            const card = document.createElement('div');
            card.className = 'region-card';
            card.dataset.region = reg;
            card.innerHTML = `
                <div class="r-name">${reg}</div>
                <div class="r-votes">${totalVotes.toLocaleString()} votes</div>
                <div class="r-leader"><i class="fas fa-flag"></i> ${leader} leads</div>
                <div class="r-bar"><div class="r-fill ${fillClass}" style="width:${Math.max(pctRuto, pctRaila)}%;"></div></div>
                <div style="display:flex;justify-content:space-between;font-size:0.6rem;color:#888;margin-top:2px;">
                    <span>Ruto ${pctRuto}%</span>
                    <span>Raila ${pctRaila}%</span>
                </div>
            `;
            card.addEventListener('click', function() {
                const regionName = this.dataset.region;
                regionFilter.value = regionName.toLowerCase().replace(/\s/g, '-');
                applyFilter();
            });
            regionMapEl.appendChild(card);
        });
    }
    renderRegionMap();
    function applyFilter() {
        const regionVal = regionFilter.value;
        let filtered = countyData;
        if (regionVal !== 'all') {
            const regionMap = {
                'nairobi': ['Nairobi'],
                'rift-valley': ['Nakuru', 'Uasin Gishu'],
                'eastern': ['Meru', 'Machakos'],
                'western': ['Kakamega', 'Bungoma'],
                'nyanza': ['Kisumu'],
                'coast': ['Mombasa', 'Kilifi'],
                'central': ['Kiambu', 'Nyeri']
            };
            const countyList = regionMap[regionVal] || [];
            filtered = countyData.filter(d => countyList.includes(d.county));
        }
        renderTable(filtered);
        updateCharts(filtered);
        updateStats(filtered);
        document.querySelectorAll('.region-card').forEach(card => {
            const reg = card.dataset.region;
            const regionSlug = reg.toLowerCase().replace(/\s/g, '-');
            if (regionVal !== 'all' && regionSlug === regionVal) {
                card.style.borderLeftColor = '#BB181E';
                card.style.borderLeftWidth = '6px';
                card.style.background = '#fcf8f0';
            } else {
                card.style.borderLeftColor = '';
                card.style.borderLeftWidth = '';
                card.style.background = '';
            }
        });
    }

    function updateCharts(data) {
        const r = data.reduce((s, d) => s + d.ruto, 0);
        const ra = data.reduce((s, d) => s + d.raila, 0);
        const w = data.reduce((s, d) => s + d.wajackoyah, 0);
        const m = data.reduce((s, d) => s + d.mwau, 0);

        candidateChart.data.datasets[0].data = [
            (r / 1e6).toFixed(2),
            (ra / 1e6).toFixed(2),
            (w / 1e6).toFixed(2),
            (m / 1e6).toFixed(2)
        ];
        candidateChart.update();
        const regAgg = {};
        data.forEach(d => {
            const reg = regionMapData[d.county]?.region || 'Other';
            if (!regAgg[reg]) regAgg[reg] = 0;
            regAgg[reg] += d.total;
        });
        const labels = Object.keys(regAgg);
        const values = Object.values(regAgg);
        regionChart.data.labels = labels;
        regionChart.data.datasets[0].data = values;
        regionChart.data.datasets[0].backgroundColor = regionColors.slice(0, labels.length);
        regionChart.update();
    }
    function updateStats(data) {
        const r = data.reduce((s, d) => s + d.ruto, 0);
        const ra = data.reduce((s, d) => s + d.raila, 0);
        const w = data.reduce((s, d) => s + d.wajackoyah, 0);
        const m = data.reduce((s, d) => s + d.mwau, 0);
        const total = r + ra + w + m;
        const winner = r >= ra ? 'Ruto' : 'Raila';
        const turnout = data.length ? ((total / (total * 1.45)) * 100).toFixed(1) : '0';
        document.getElementById('totalVotes').textContent = (total / 1e6).toFixed(1) + 'M';
        document.getElementById('turnout').textContent = turnout + '%';
        document.getElementById('winner').textContent = winner;
        document.getElementById('candidates').textContent = data.length ? '4' : '0';
    }
    function resetFilter() {
        regionFilter.value = 'all';
        yearFilter.value = '2022';
        applyFilter();
        document.querySelectorAll('.region-card').forEach(card => {
            card.style.borderLeftColor = '';
            card.style.borderLeftWidth = '';
            card.style.background = '';
        });
    }
    applyBtn.addEventListener('click', applyFilter);
    resetBtn.addEventListener('click', resetFilter);
    updateStats(countyData);
    console.log('🇰🇪 Kenya Election Hub loaded successfully!');
    // ===== HAMBURGER TOGGLE =====
    const hamburger = document.getElementById('hamburger');
    const navList = document.querySelector('.nav-list');

    if (hamburger && navList) {
        hamburger.addEventListener('click', function() {
            navList.classList.toggle('open');
        });
    }

    // ===== SECTION SWITCHING =====
    const navLinks = document.querySelectorAll('.nav-list a');
    const sections = document.querySelectorAll('.page-section');

    function showSection(sectionId) {
        // Hide all sections
        sections.forEach(sec => sec.classList.remove('active'));
        // Show the target
        const target = document.getElementById(sectionId);
        if (target) target.classList.add('active');
        // Update active link
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === #${sectionId}) {
                link.classList.add('active');
            }
        });
        // Close mobile menu after click
        if (navList) navList.classList.remove('open');
    }

    // Add click listeners to nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            const sectionId = href.substring(1); // remove '#'
            showSection(sectionId);
            // Update URL hash
            if (history.pushState) history.pushState(null, null, href);
        });
    });

    // On page load, show the section from URL hash (or default to 'home')
    window.addEventListener('DOMContentLoaded', function() {
        const hash = window.location.hash.substring(1) || 'home';
        showSection(hash);
    });

    // Handle browser back/forward
    window.addEventListener('hashchange', function() {
        const hash = window.location.hash.substring(1) || 'home';
        showSection(hash);
    });
})();