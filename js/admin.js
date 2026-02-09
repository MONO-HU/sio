/* ===================================
   Admin Dashboard - JavaScript
   Supabase Integration (No Build Tools)
   =================================== */

// ===== CONFIGURATION =====
const SUPABASE_URL = 'https://rvrmjljukkeaflbpvtsy.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ2cm1qbGp1a2tlYWZsYnB2dHN5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA0NDAwNTgsImV4cCI6MjA4NjAxNjA1OH0.kYnCSF9oTDaQnl4YLOz-dBoANhzxNVuxebVOmuaVpK4';

// Simple password - change this
const ADMIN_PASSWORD = 'yt, i3M3qDiTL5&U';

// Headers for Supabase REST API
const headers = {
    'apikey': SUPABASE_ANON_KEY,
    'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
    'Content-Type': 'application/json',
    'Prefer': 'return=representation'
};

const headersNoPrefer = {
    'apikey': SUPABASE_ANON_KEY,
    'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
    'Content-Type': 'application/json'
};

// ===== SUPABASE REST HELPERS =====
const supabase = {
    async select(table, query = '') {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?${query}`, {
            headers: headersNoPrefer
        });
        if (!res.ok) {
            const err = await res.json().catch(() => ({}));
            throw new Error(err.message || `Error fetching ${table}`);
        }
        return res.json();
    },

    async upsert(table, data, onConflict = 'id') {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?on_conflict=${onConflict}`, {
            method: 'POST',
            headers: { ...headers, 'Prefer': 'return=representation,resolution=merge-duplicates' },
            body: JSON.stringify(data)
        });
        if (!res.ok) {
            const err = await res.json().catch(() => ({}));
            throw new Error(err.message || `Error upserting ${table}`);
        }
        return res.json();
    },

    async update(table, id, data) {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?id=eq.${id}`, {
            method: 'PATCH',
            headers,
            body: JSON.stringify(data)
        });
        if (!res.ok) {
            const err = await res.json().catch(() => ({}));
            throw new Error(err.message || `Error updating ${table}`);
        }
        return res.json();
    },

    async insert(table, data) {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
            method: 'POST',
            headers,
            body: JSON.stringify(data)
        });
        if (!res.ok) {
            const err = await res.json().catch(() => ({}));
            throw new Error(err.message || `Error inserting ${table}`);
        }
        return res.json();
    },

    async deleteRow(table, column, value) {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?${column}=eq.${value}`, {
            method: 'DELETE',
            headers
        });
        if (!res.ok) {
            const err = await res.json().catch(() => ({}));
            throw new Error(err.message || `Error deleting from ${table}`);
        }
        return res.json();
    },

    // Storage helpers
    async uploadFile(bucket, path, file) {
        const res = await fetch(`${SUPABASE_URL}/storage/v1/object/${bucket}/${path}`, {
            method: 'POST',
            headers: {
                'apikey': SUPABASE_ANON_KEY,
                'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
                'x-upsert': 'true'
            },
            body: file
        });
        if (!res.ok) {
            const err = await res.json().catch(() => ({}));
            throw new Error(err.message || 'Upload failed');
        }
        return res.json();
    },

    async deleteFile(bucket, paths) {
        const res = await fetch(`${SUPABASE_URL}/storage/v1/object/${bucket}`, {
            method: 'DELETE',
            headers: {
                'apikey': SUPABASE_ANON_KEY,
                'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ prefixes: paths })
        });
        return res.ok;
    },

    getPublicUrl(bucket, path) {
        return `${SUPABASE_URL}/storage/v1/object/public/${bucket}/${path}`;
    }
};

// ===== STATE =====
let currentSettings = {};
let portfolioImages = [];
let siteImages = [];
let currentFilter = 'all';

// ===== LOGIN =====
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const password = document.getElementById('loginPassword').value;

    if (password === ADMIN_PASSWORD) {
        sessionStorage.setItem('admin_logged_in', 'true');
        showDashboard();
    } else {
        const error = document.getElementById('loginError');
        error.style.display = 'flex';
        setTimeout(() => error.style.display = 'none', 3000);
    }
});

function togglePassword() {
    const input = document.getElementById('loginPassword');
    const icon = document.querySelector('.toggle-pass i');
    if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fas fa-eye-slash';
    } else {
        input.type = 'password';
        icon.className = 'fas fa-eye';
    }
}

function logout() {
    sessionStorage.removeItem('admin_logged_in');
    document.getElementById('adminDashboard').style.display = 'none';
    document.getElementById('loginScreen').style.display = 'flex';
}

function showDashboard() {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('adminDashboard').style.display = 'flex';
    loadAllData();
}

// Check session on load
if (sessionStorage.getItem('admin_logged_in') === 'true') {
    showDashboard();
}

// ===== SIDEBAR NAVIGATION =====
const navItems = document.querySelectorAll('.nav-item');
const sections = document.querySelectorAll('.content-section');
const pageTitle = document.getElementById('pageTitle');

const sectionTitles = {
    stats: 'الاحصائيات',
    contact: 'بيانات التواصل',
    social: 'السوشيال ميديا',
    images: 'ادارة الصور',
    portfolio: 'معرض الاعمال'
};

navItems.forEach(item => {
    item.addEventListener('click', function(e) {
        e.preventDefault();
        const section = this.dataset.section;

        navItems.forEach(n => n.classList.remove('active'));
        this.classList.add('active');

        sections.forEach(s => s.classList.remove('active'));
        document.getElementById(`section-${section}`).classList.add('active');

        pageTitle.textContent = sectionTitles[section] || '';

        // Close sidebar on mobile
        const sidebar = document.getElementById('sidebar');
        const overlay = document.querySelector('.sidebar-overlay');
        if (window.innerWidth <= 900) {
            sidebar.classList.remove('open');
            if (overlay) overlay.classList.remove('show');
        }
    });
});

// Mobile menu toggle
document.getElementById('menuToggle').addEventListener('click', function() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('open');

    let overlay = document.querySelector('.sidebar-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'sidebar-overlay';
        document.body.appendChild(overlay);
        overlay.addEventListener('click', function() {
            sidebar.classList.remove('open');
            this.classList.remove('show');
        });
    }
    overlay.classList.toggle('show');
});

// ===== LOAD DATA =====
async function loadAllData() {
    showLoading('جاري تحميل البيانات...');
    try {
        await Promise.all([
            loadSettings(),
            loadPortfolioImages(),
            loadSiteImages()
        ]);
        showToast('تم تحميل البيانات بنجاح', 'success');
    } catch (err) {
        console.error('Load error:', err);
        showToast('حصل خطأ في تحميل البيانات: ' + err.message, 'error');
    }
    hideLoading();
}

async function loadSettings() {
    const data = await supabase.select('site_settings', 'select=*&limit=1');
    if (data && data.length > 0) {
        currentSettings = data[0];
        fillSettingsForm(currentSettings);
    }
}

function fillSettingsForm(s) {
    const fields = ['projects_count', 'clients_count', 'experience_years', 'phone', 'email', 'whatsapp_link', 'facebook_link', 'instagram_link'];
    fields.forEach(f => {
        const el = document.getElementById(f);
        if (el && s[f] !== undefined && s[f] !== null) {
            el.value = s[f];
        }
    });
}

async function loadPortfolioImages() {
    const data = await supabase.select('portfolio_images', 'select=*&order=created_at.desc');
    portfolioImages = data || [];
    renderPortfolioGrid();
}

async function loadSiteImages() {
    const data = await supabase.select('site_images', 'select=*');
    siteImages = data || [];
    siteImages.forEach(img => {
        const preview = document.getElementById(`preview-${img.slot}`);
        if (preview) {
            const imgEl = preview.querySelector('img');
            if (imgEl) {
                imgEl.src = img.image_url + '?t=' + Date.now();
            }
        }
    });
}

// ===== SAVE SETTINGS =====
async function saveSettings() {
    const btn = document.querySelector('.content-section.active .btn-save');
    if (btn) {
        btn.classList.add('saving');
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الحفظ...';
    }

    try {
        const data = {
            id: 1,
            projects_count: parseInt(document.getElementById('projects_count').value) || 0,
            clients_count: parseInt(document.getElementById('clients_count').value) || 0,
            experience_years: parseInt(document.getElementById('experience_years').value) || 0,
            phone: document.getElementById('phone').value.trim(),
            email: document.getElementById('email').value.trim(),
            whatsapp_link: document.getElementById('whatsapp_link').value.trim(),
            facebook_link: document.getElementById('facebook_link').value.trim(),
            instagram_link: document.getElementById('instagram_link').value.trim()
        };

        await supabase.update('site_settings', 1, data);
        currentSettings = { ...currentSettings, ...data };
        showToast('تم حفظ التغييرات بنجاح!', 'success');
    } catch (err) {
        console.error('Save error:', err);
        showToast('حصل خطأ في الحفظ: ' + err.message, 'error');
    }

    if (btn) {
        btn.classList.remove('saving');
        btn.innerHTML = '<i class="fas fa-save"></i> حفظ التغييرات';
    }
}

// ===== STAT ADJUSTERS =====
function adjustStat(field, delta) {
    const input = document.getElementById(field);
    if (!input) return;
    let val = parseInt(input.value) || 0;
    val = Math.max(0, val + delta);
    input.value = val;
}

// ===== UPLOAD SITE IMAGE =====
async function uploadSiteImage(inputEl, slot) {
    const file = inputEl.files[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
        showToast('حجم الملف كبير جدا (اكبر من 10MB)', 'error');
        return;
    }

    showLoading('جاري رفع الصورة...');

    try {
        const ext = file.name.split('.').pop().toLowerCase();
        const filePath = `site/${slot}.${ext}`;

        await supabase.uploadFile('site-images', filePath, file);
        const publicUrl = supabase.getPublicUrl('site-images', filePath);

        // Upsert into site_images table
        await supabase.upsert('site_images', {
            slot: slot,
            image_url: publicUrl,
            file_path: filePath,
            updated_at: new Date().toISOString()
        }, 'slot');

        // Update preview
        const preview = document.getElementById(`preview-${slot}`);
        if (preview) {
            const imgEl = preview.querySelector('img');
            if (imgEl) {
                imgEl.src = publicUrl + '?t=' + Date.now();
            }
        }

        showToast('تم رفع الصورة بنجاح!', 'success');
    } catch (err) {
        console.error('Upload error:', err);
        showToast('حصل خطأ في رفع الصورة: ' + err.message, 'error');
    }

    hideLoading();
    inputEl.value = '';
}

async function removeSiteImage(slot) {
    if (!confirm('متأكد تريد حذف هذه الصورة؟')) return;

    showLoading('جاري الحذف...');

    try {
        const existing = siteImages.find(i => i.slot === slot);
        if (existing && existing.file_path) {
            await supabase.deleteFile('site-images', [existing.file_path]);
        }
        await supabase.deleteRow('site_images', 'slot', slot);

        // Reset preview to default
        const defaults = {
            'logo': 'images/logo-gold.png',
            'profile-front': 'images/about-photo.jpg',
            'profile-back': 'images/back-profile.jpg',
            'about-photo': 'images/new-about.jpg',
            'favicon': 'images/favicon.png'
        };

        const preview = document.getElementById(`preview-${slot}`);
        if (preview) {
            const imgEl = preview.querySelector('img');
            if (imgEl) {
                imgEl.src = defaults[slot] || '';
            }
        }

        siteImages = siteImages.filter(i => i.slot !== slot);
        showToast('تم حذف الصورة', 'success');
    } catch (err) {
        console.error('Delete error:', err);
        showToast('حصل خطأ في الحذف: ' + err.message, 'error');
    }

    hideLoading();
}

// ===== PORTFOLIO IMAGES =====
async function uploadPortfolioImages(inputEl) {
    const files = Array.from(inputEl.files);
    if (!files.length) return;

    const category = document.getElementById('portfolioCategory').value;
    showLoading(`جاري رفع ${files.length} صورة...`);

    let successCount = 0;

    for (const file of files) {
        try {
            if (file.size > 10 * 1024 * 1024) {
                showToast(`الملف ${file.name} كبير جدا`, 'error');
                continue;
            }

            const ext = file.name.split('.').pop().toLowerCase();
            const timestamp = Date.now();
            const randomStr = Math.random().toString(36).substring(2, 8);
            const filePath = `portfolio/${category}/${timestamp}_${randomStr}.${ext}`;

            await supabase.uploadFile('site-images', filePath, file);
            const publicUrl = supabase.getPublicUrl('site-images', filePath);

            await supabase.insert('portfolio_images', {
                category: category,
                image_url: publicUrl,
                file_path: filePath
            });

            successCount++;
        } catch (err) {
            console.error('Upload error for', file.name, err);
            showToast(`خطأ في رفع ${file.name}`, 'error');
        }
    }

    if (successCount > 0) {
        showToast(`تم رفع ${successCount} صورة بنجاح!`, 'success');
        await loadPortfolioImages();
    }

    hideLoading();
    inputEl.value = '';
}

async function deletePortfolioImage(id, filePath) {
    if (!confirm('متأكد تريد حذف هذه الصورة؟')) return;

    showLoading('جاري الحذف...');

    try {
        if (filePath) {
            await supabase.deleteFile('site-images', [filePath]);
        }
        await supabase.deleteRow('portfolio_images', 'id', id);
        portfolioImages = portfolioImages.filter(img => img.id !== id);
        renderPortfolioGrid();
        showToast('تم حذف الصورة بنجاح', 'success');
    } catch (err) {
        console.error('Delete error:', err);
        showToast('حصل خطأ في الحذف: ' + err.message, 'error');
    }

    hideLoading();
}

function filterPortfolio(filter) {
    currentFilter = filter;
    document.querySelectorAll('.filter-chip').forEach(c => {
        c.classList.toggle('active', c.dataset.filter === filter);
    });
    renderPortfolioGrid();
}

function renderPortfolioGrid() {
    const grid = document.getElementById('portfolioGrid');
    const empty = document.getElementById('portfolioEmpty');

    const categoryLabels = {
        logos: 'شعارات',
        posters: 'بوسترات',
        covers: 'اغلفة',
        certificates: 'شهادات',
        wedding: 'افراح',
        brand: 'هوية بصرية'
    };

    let filtered = portfolioImages;
    if (currentFilter !== 'all') {
        filtered = portfolioImages.filter(img => img.category === currentFilter);
    }

    if (filtered.length === 0) {
        grid.innerHTML = '';
        const emptyDiv = document.createElement('div');
        emptyDiv.className = 'portfolio-empty-state';
        emptyDiv.innerHTML = '<i class="fas fa-images"></i><p>مفيش صور في الفئة دي</p>';
        grid.appendChild(emptyDiv);
        return;
    }

    grid.innerHTML = filtered.map(img => `
        <div class="portfolio-item-card" data-category="${img.category}">
            <img src="${img.image_url}" alt="${img.category}" class="portfolio-item-img" loading="lazy"
                 onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22><rect fill=%22%231a1a26%22 width=%22200%22 height=%22200%22/><text x=%2250%25%22 y=%2250%25%22 fill=%22%23666%22 text-anchor=%22middle%22 dy=%22.3em%22 font-size=%2214%22>Error</text></svg>'">
            <div class="portfolio-item-info">
                <span class="portfolio-item-category">${categoryLabels[img.category] || img.category}</span>
                <button class="portfolio-item-delete" onclick="deletePortfolioImage(${img.id}, '${img.file_path || ''}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

// ===== DRAG & DROP =====
const uploadBox = document.getElementById('uploadBox');
if (uploadBox) {
    ['dragenter', 'dragover'].forEach(evt => {
        uploadBox.addEventListener(evt, e => {
            e.preventDefault();
            uploadBox.classList.add('dragover');
        });
    });

    ['dragleave', 'drop'].forEach(evt => {
        uploadBox.addEventListener(evt, e => {
            e.preventDefault();
            uploadBox.classList.remove('dragover');
        });
    });

    uploadBox.addEventListener('drop', e => {
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            const input = uploadBox.querySelector('input[type="file"]');
            if (input) {
                const dt = new DataTransfer();
                for (const f of files) dt.items.add(f);
                input.files = dt.files;
                uploadPortfolioImages(input);
            }
        }
    });
}

// ===== TOAST =====
function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const icons = { success: 'check-circle', error: 'exclamation-circle', info: 'info-circle' };
    toast.innerHTML = `<i class="fas fa-${icons[type] || 'info-circle'}"></i> ${message}`;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-20px)';
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

// ===== LOADING =====
function showLoading(text = 'جاري التحميل...') {
    document.getElementById('loadingText').textContent = text;
    document.getElementById('loadingOverlay').style.display = 'flex';
}

function hideLoading() {
    document.getElementById('loadingOverlay').style.display = 'none';
}
