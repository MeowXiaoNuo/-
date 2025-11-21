// 平滑滚动到锚点
const navLinks = document.querySelectorAll('nav ul li a');
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 65, // 考虑导航栏高度
                    behavior: 'smooth'
                });
            }
        }
    });
});

// FAQ折叠展开
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
    // Only attach click listener to the h3 element for toggling
    const h3 = item.querySelector('h3');
    if (h3) {
        h3.addEventListener('click', function() {
            item.classList.toggle('open');
            const p = item.querySelector('p');
            if (p) { // 确保p元素存在
                if (item.classList.contains('open')) {
                    p.style.display = 'block';
                } else {
                    p.style.display = 'none';
                }
            }
        });
    }
    // Default to collapsed state
    const p = item.querySelector('p');
    if (p) p.style.display = 'none';
});

// 滚动时高亮导航栏当前板块
const sections = document.querySelectorAll('section'); // Update this if new sections are added dynamically
window.addEventListener('scroll', () => {
    let scrollPos = document.documentElement.scrollTop || document.body.scrollTop;
    let currentActive = null;

    // Iterate through all sections, find the one currently in view
    sections.forEach(section => {
        // Offset from top of viewport to the section (considering nav height)
        const sectionTop = section.offsetTop - 80;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
            currentActive = section.getAttribute('id');
        }
    });

    // Remove 'active' class from all nav links
    navLinks.forEach(link => link.classList.remove('active'));

    // Add 'active' class to the current section's corresponding nav link
    if (currentActive) {
        const activeLink = document.querySelector(`nav ul li a[href="#${currentActive}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    } else {
        // If not in any specific section (e.g., at the very top or bottom), highlight '首页'
        const homeLink = document.querySelector('nav ul li a[href="#home"]');
        if (homeLink) {
            homeLink.classList.add('active');
        }
    }
});


// 弹窗逻辑
function showModal(content) {
    const modal = document.getElementById('custom-modal');
    const body = modal.querySelector('.custom-modal-body');
    body.textContent = content;
    modal.classList.add('show');
}
function hideModal() {
    document.getElementById('custom-modal').classList.remove('show');
}
// 关闭按钮点击事件
const modalCloseBtn = document.querySelector('.custom-modal-close');
if (modalCloseBtn) {
    modalCloseBtn.onclick = hideModal;
}
// 点击遮罩关闭
const customModal = document.getElementById('custom-modal');
if (customModal) {
    customModal.onclick = function(e) {
        if (e.target === this) hideModal();
    };
}


// 绑定社交链接按钮事件
const socialLinks = document.querySelectorAll('.social-link');
socialLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault(); // 阻止默认跳转
        if (this.textContent.includes('Discord')) {
            showModal('mcfeng__19704');
        } else if (this.textContent.includes('QQ')) {
            showModal('QQ：3523637630');
        } else if (this.textContent.includes('微信')) {
            showModal('手机号：18226294900');
        }
    });
});

// 欢迎页进入逻辑
const welcomeBtn = document.querySelector('.welcome-btn');
const welcomeOverlay = document.getElementById('welcome-overlay');
const mainContent = document.getElementById('main-content');

if (welcomeBtn && welcomeOverlay && mainContent) {
    welcomeBtn.addEventListener('click', function() {
        welcomeOverlay.classList.add('hidden'); // Add hidden class to trigger transition
        // Wait for transition to end before setting display: none
        welcomeOverlay.addEventListener('transitionend', function handler() {
            welcomeOverlay.style.display = 'none'; // Fully hide the overlay
            mainContent.style.display = 'block'; // Show main content
            welcomeOverlay.removeEventListener('transitionend', handler); // Remove self
        });
    });
}

// Ensure initial state: main content hidden, welcome overlay visible
document.addEventListener('DOMContentLoaded', () => {
    if (welcomeOverlay) welcomeOverlay.classList.remove('hidden'); // Ensure welcome overlay is visible initially (remove hidden if added by some browser behavior)
    if (mainContent) mainContent.style.display = 'none'; // Ensure main content is hidden initially
});

// Query Online Players functionality
const queryOnlinePlayersBtn = document.getElementById('queryOnlinePlayersBtn');
const onlinePlayersTableBody = document.querySelector('#onlinePlayersTable tbody');
const playerCountText = document.getElementById('playerCountText');

if (queryOnlinePlayersBtn && onlinePlayersTableBody && playerCountText) {
    queryOnlinePlayersBtn.addEventListener('click', function() {
        generateAndDisplayPlayers();
    });
}

function generateAndDisplayPlayers() {
    onlinePlayersTableBody.innerHTML = ''; // Clear existing data
    
    // Abstract Chinese names
    const prefixes = ['清风', '明月', '星辰', '烟雨', '孤城', '幽谷', '霜叶', '流云', '暮光', '尘埃', '梦境', '虚无'];
    const suffixes = ['之影', '之灵', '行者', '舞者', '遗迹', '之歌', '低语', '守望者', '追风', '独步', '无痕', '传说'];

    const playerTitles = ['冒险家', '建造者', '红石大师', '农场主', '矿工', '附魔师', '探险家', '神射手', 'PVP战神', '服务器之光', '新手', '高玩'];
    const genders = ['男', '女', '保密'];
    const numPlayers = Math.floor(Math.random() * 10) + 5; // Random number of players between 5 and 14
    
    for (let i = 0; i < numPlayers; i++) {
        const randomPrefix = prefixes[Math.floor(Math.random() * prefixes.length)];
        const randomSuffix = suffixes[Math.floor(Math.random() * suffixes.length)];
        const playerId = `${randomPrefix}${randomSuffix}_${Math.floor(Math.random() * 900) + 100}`; // Combine words with a random number

        const gender = genders[Math.floor(Math.random() * genders.length)];
        const onlineDurationHours = Math.floor(Math.random() * 500) + 1; // 1 to 500 hours
        const onlineDuration = `${onlineDurationHours}小时`; // Always display in hours
        const rechargePoints = Math.floor(Math.random() * 10000);
        const playerTitle = playerTitles[Math.floor(Math.random() * playerTitles.length)];

        const row = onlinePlayersTableBody.insertRow();
        row.insertCell(0).textContent = playerId;
        row.insertCell(1).textContent = gender;
        row.insertCell(2).textContent = onlineDuration;
        row.insertCell(3).textContent = rechargePoints;
        row.insertCell(4).textContent = playerTitle;
    }
    playerCountText.textContent = `当前在线玩家数量：${numPlayers}人`;
    playerCountText.style.display = 'block'; // Show player count
}