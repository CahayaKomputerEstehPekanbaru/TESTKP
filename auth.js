/* =========================================================
   auth.js - dipakai bersama oleh semua halaman
   - Mengubah tombol "Login" jadi "Logout" jika admin sudah login
   - Menampilkan popup konfirmasi sebelum logout
   ========================================================= */
(function () {
    'use strict';

    function isAdminLoggedIn() {
        return sessionStorage.getItem('adminAccess') === 'true';
    }

    // ---------- Popup konfirmasi (dibuat lewat JS, tidak perlu HTML tambahan) ----------
    function injectModalStyle() {
        if (document.getElementById('auth-modal-style')) return;
        const css = document.createElement('style');
        css.id = 'auth-modal-style';
        css.textContent = `
            .auth-overlay{position:fixed;inset:0;background:rgba(0,0,0,.55);display:flex;
                align-items:center;justify-content:center;z-index:9999;padding:20px;}
            .auth-modal{background:#fff;border-radius:14px;max-width:380px;width:100%;
                padding:28px 24px;text-align:center;box-shadow:0 10px 40px rgba(0,0,0,.35);
                font-family:'Segoe UI',Tahoma,Geneva,Verdana,sans-serif;color:#333;}
            .auth-modal .auth-icon{font-size:2.4rem;color:#e11d48;margin-bottom:8px;}
            .auth-modal h3{margin:0 0 8px;color:#222;}
            .auth-modal p{margin:0 0 22px;color:#666;line-height:1.5;}
            .auth-modal .auth-actions{display:flex;gap:10px;justify-content:center;}
            .auth-modal button{flex:1;padding:10px 16px;border-radius:22px;font-size:1rem;
                font-weight:600;cursor:pointer;border:2px solid transparent;transition:transform .15s,background .2s;}
            .auth-modal button:hover{transform:translateY(-1px);}
            .auth-modal .auth-yes{background:#e11d48;color:#fff;border-color:#e11d48;}
            .auth-modal .auth-yes:hover{background:#c5163a;border-color:#c5163a;}
            .auth-modal .auth-no{background:#fff;color:#555;border-color:#bbb;}
            .auth-modal .auth-no:hover{background:#f2f2f2;}
        `;
        document.head.appendChild(css);
    }

    function confirmLogout(onConfirm) {
        injectModalStyle();
        const overlay = document.createElement('div');
        overlay.className = 'auth-overlay';
        overlay.innerHTML = `
            <div class="auth-modal" role="dialog" aria-modal="true" aria-labelledby="auth-title">
                <div class="auth-icon"><i class="fas fa-right-from-bracket"></i></div>
                <h3 id="auth-title">Keluar dari akun admin?</h3>
                <p>Anda harus login ulang (email + OTP + password) untuk mengedit data lagi.</p>
                <div class="auth-actions">
                    <button type="button" class="auth-no">Batal</button>
                    <button type="button" class="auth-yes">Setuju, Keluar</button>
                </div>
            </div>`;
        document.body.appendChild(overlay);

        const close = () => { overlay.remove(); document.removeEventListener('keydown', onKey); };
        const onKey = (e) => { if (e.key === 'Escape') close(); };
        document.addEventListener('keydown', onKey);

        overlay.querySelector('.auth-no').addEventListener('click', close);
        overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
        overlay.querySelector('.auth-yes').addEventListener('click', () => {
            close();
            onConfirm();
        });
        overlay.querySelector('.auth-no').focus();
    }

    function doLogout() {
        sessionStorage.removeItem('adminAccess');
        sessionStorage.removeItem('adminEmail');
    }

    // ---------- Ubah tombol Login -> Logout di header ----------
    function setupHeaderButton() {
        const btn = document.querySelector('.login-container #login-btn');
        if (!btn) return; // halaman keamanan.html punya tombolnya sendiri

        if (isAdminLoggedIn()) {
            btn.innerHTML = '<i class="fas fa-right-from-bracket"></i> Logout';
            btn.setAttribute('href', '#');
            btn.style.background = '#e11d48';
            btn.style.borderColor = '#e11d48';
            btn.addEventListener('click', function (e) {
                e.preventDefault();
                confirmLogout(function () {
                    doLogout();
                    window.location.reload();
                });
            });
        } else {
            btn.textContent = 'Login';
            btn.setAttribute('href', 'keamanan.html');
        }
    }

    // Dipakai juga oleh keamanan.html
    window.AuthUI = { isAdminLoggedIn, confirmLogout, doLogout };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', setupHeaderButton);
    } else {
        setupHeaderButton();
    }
})();
