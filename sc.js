/**
 * ============================================
 * Perfect Community - نظام الحماية والتحميل المتقدم
 * ============================================
 * إصدار: 2.0.0 (خفيف وسريع مع حماية قوية)
 * ============================================
 */

const PC_SYSTEM = {
    // إعدادات النظام
    config: {
        debugMode: false,
        security: {
            disableDevTools: true,
            disableRightClick: false,
            disableCopy: false,
            disableDragDrop: false
        },
        discordWebhook: 'https://discord.com/api/webhooks/1379114937837682718/rAIsDAn9XHjiebp0TMKKMYIH6fMJRXl9lCkNriW3a2dlk93PJmVvw9UFpVFoqiefU9Nw',
        notifications: {
            position: 'top-right', // top-right, top-left, bottom-right, bottom-left
            duration: 4000,
            maxVisible: 3
        },
        loading: {
            enable: true,
            animation: 'glow', // glow, shine, pulse, fade
            color: '#3399FF',
            duration: 500,
            overlay: true
        }
    },
    
    // حالة النظام
    state: {
        initialized: false,
        currentPage: window.location.pathname.split('/').pop() || 'index.html',
        notifications: [],
        pageLoading: false,
        transitions: []
    },
    
    // تهيئة النظام
    init() {
        if (this.state.initialized) return;
        
        console.log('✨ نظام Perfect Community - جاهز للعمل');
        
        // إضافة أنماط CSS الأساسية
        this.addCoreStyles();
        
        // تطبيق الحمايات
        this.applySecurity();
        
        // إعداد نظام الإشعارات المتقدم
        this.setupNotifications();
        
        // إعداد شاشة التحميل
        if (this.config.loading.enable) {
            this.setupLoadingSystem();
        }
        
        // إعداد التسجيل والتتبع
        this.setupLogging();
        
        this.state.initialized = true;

    },
    
    // إضافة الأنماط الأساسية
    addCoreStyles() {
        const style = document.createElement('style');
        style.textContent = `
            /* ============================================
               نظام الإشعارات المتقدم
               ============================================ */
            
            .pc-notify-container {
                position: fixed;
                z-index: 100000;
                max-width: 380px;
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                pointer-events: none;
            }
            
            .pc-notify-container.top-right {
                top: 20px;
                right: 20px;
            }
            
            .pc-notify-container.top-left {
                top: 20px;
                left: 20px;
            }
            
            .pc-notify-container.bottom-right {
                bottom: 20px;
                right: 20px;
            }
            
            .pc-notify-container.bottom-left {
                bottom: 20px;
                left: 20px;
            }
            
            .pc-notify {
                background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
                border-radius: 12px;
                padding: 18px 20px;
                margin-bottom: 15px;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12), 
                            0 2px 10px rgba(0, 0, 0, 0.06),
                            inset 0 1px 0 rgba(255, 255, 255, 0.8);
                border: 1px solid rgba(0, 0, 0, 0.08);
                transform: translateY(-20px) scale(0.95);
                opacity: 0;
                animation: pc-notify-enter 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
                position: relative;
                overflow: hidden;
                pointer-events: auto;
                backdrop-filter: blur(10px);
                -webkit-backdrop-filter: blur(10px);
            }
            
            .pc-notify::before {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                height: 1px;
                background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.8), transparent);
            }
            
            .pc-notify.success {
                border-left: 4px solid #10B981;
                background: linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%);
            }
            
            .pc-notify.error {
                border-left: 4px solid #EF4444;
                background: linear-gradient(135deg, #ffffff 0%, #fef2f2 100%);
            }
            
            .pc-notify.warning {
                border-left: 4px solid #F59E0B;
                background: linear-gradient(135deg, #ffffff 0%, #fffbeb 100%);
            }
            
            .pc-notify.info {
                border-left: 4px solid #3B82F6;
                background: linear-gradient(135deg, #ffffff 0%, #eff6ff 100%);
            }
            
            .pc-notify-header {
                display: flex;
                align-items: center;
                gap: 12px;
                margin-bottom: 8px;
            }
            
            .pc-notify-icon {
                width: 32px;
                height: 32px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 16px;
                font-weight: 600;
                flex-shrink: 0;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            }
            
            .pc-notify.success .pc-notify-icon {
                background: linear-gradient(135deg, #10B981, #34D399);
                color: white;
            }
            
            .pc-notify.error .pc-notify-icon {
                background: linear-gradient(135deg, #EF4444, #F87171);
                color: white;
            }
            
            .pc-notify.warning .pc-notify-icon {
                background: linear-gradient(135deg, #F59E0B, #FBBF24);
                color: white;
            }
            
            .pc-notify.info .pc-notify-icon {
                background: linear-gradient(135deg, #3B82F6, #60A5FA);
                color: white;
            }
            
            .pc-notify-title {
                font-weight: 600;
                font-size: 16px;
                color: #1F2937;
                margin: 0;
                flex-grow: 1;
            }
            
            .pc-notify-message {
                font-size: 14px;
                line-height: 1.5;
                color: #4B5563;
                margin: 0;
                padding-left: 44px;
            }
            
            .pc-notify-close {
                position: absolute;
                top: 16px;
                left: 16px;
                background: rgba(0, 0, 0, 0.05);
                border: none;
                color: #6B7280;
                cursor: pointer;
                padding: 4px;
                font-size: 12px;
                line-height: 1;
                width: 22px;
                height: 22px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 6px;
                transition: all 0.2s;
                opacity: 0.7;
            }
            
            .pc-notify-close:hover {
                opacity: 1;
                background: rgba(0, 0, 0, 0.1);
                color: #374151;
                transform: rotate(90deg);
            }
            
            .pc-notify-progress {
                position: absolute;
                bottom: 0;
                left: 0;
                height: 3px;
                background: rgba(0, 0, 0, 0.05);
                width: 100%;
                overflow: hidden;
                border-radius: 0 0 12px 12px;
            }
            
            .pc-notify-progress-bar {
                height: 100%;
                width: 100%;
                transform: scaleX(1);
                transform-origin: left;
                animation: pc-notify-progress linear forwards;
            }
            
            .pc-notify.success .pc-notify-progress-bar {
                background: linear-gradient(90deg, #10B981, #34D399);
            }
            
            .pc-notify.error .pc-notify-progress-bar {
                background: linear-gradient(90deg, #EF4444, #F87171);
            }
            
            .pc-notify.warning .pc-notify-progress-bar {
                background: linear-gradient(90deg, #F59E0B, #FBBF24);
            }
            
            .pc-notify.info .pc-notify-progress-bar {
                background: linear-gradient(90deg, #3B82F6, #60A5FA);
            }
            
            @keyframes pc-notify-enter {
                to {
                    transform: translateY(0) scale(1);
                    opacity: 1;
                }
            }
            
            @keyframes pc-notify-exit {
                to {
                    transform: translateY(-20px) scale(0.95);
                    opacity: 0;
                }
            }
            
            @keyframes pc-notify-progress {
                from {
                    transform: scaleX(1);
                }
                to {
                    transform: scaleX(0);
                }
            }
            
            /* ============================================
               نظام تحميل الصفحات (تأثير اللمعان الخفيف)
               ============================================ */
            
            .pc-loading {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 999999;
                pointer-events: none;
                opacity: 0;
                transition: opacity 0.3s ease;
            }
            
            .pc-loading.active {
                opacity: 1;
                pointer-events: auto;
            }
            
            .pc-loading-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(10, 25, 41, 0.7);
                backdrop-filter: blur(8px);
                -webkit-backdrop-filter: blur(8px);
            }
            
            .pc-loading-effect {
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: 100px;
                height: 100px;
            }
            
            /* تأثير اللمعان */
            .pc-glow-effect {
                position: relative;
                width: 100%;
                height: 100%;
            }
            
            .pc-glow-effect::before {
                content: '';
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: 60px;
                height: 60px;
                border-radius: 50%;
                background: ${this.config.loading.color};
                filter: blur(25px);
                opacity: 0.8;
                animation: pc-glow-pulse 2s ease-in-out infinite;
            }
            
            .pc-glow-effect::after {
                content: '';
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: 40px;
                height: 40px;
                border-radius: 50%;
                background: white;
                box-shadow: 0 0 40px ${this.config.loading.color},
                            0 0 60px ${this.config.loading.color},
                            0 0 80px ${this.config.loading.color};
                animation: pc-glow-spin 1.5s linear infinite;
            }
            
            /* تأثير البريق */
            .pc-shine-effect {
                position: relative;
                width: 100%;
                height: 100%;
            }
            
            .pc-shine-effect::before {
                content: '';
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: 80px;
                height: 80px;
                background: conic-gradient(
                    from 0deg,
                    transparent,
                    ${this.config.loading.color},
                    transparent
                );
                border-radius: 50%;
                animation: pc-shine-rotate 1.5s linear infinite;
                filter: blur(10px);
            }
            
            /* تأثير النبض */
            .pc-pulse-effect {
                position: relative;
                width: 100%;
                height: 100%;
            }
            
            .pc-pulse-effect::before,
            .pc-pulse-effect::after {
                content: '';
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                border-radius: 50%;
                background: ${this.config.loading.color};
                opacity: 0.3;
            }
            
            .pc-pulse-effect::before {
                width: 80px;
                height: 80px;
                animation: pc-pulse-outer 2s ease-out infinite;
            }
            
            .pc-pulse-effect::after {
                width: 40px;
                height: 40px;
                animation: pc-pulse-inner 2s ease-out infinite;
            }
            
            /* تأثير التلاشي */
            .pc-fade-effect {
                display: flex;
                gap: 15px;
                align-items: center;
                justify-content: center;
                height: 100%;
            }
            
            .pc-fade-effect div {
                width: 20px;
                height: 20px;
                border-radius: 50%;
                background: ${this.config.loading.color};
                animation: pc-fade-bounce 1.4s ease-in-out infinite;
            }
            
            .pc-fade-effect div:nth-child(1) {
                animation-delay: -0.32s;
            }
            
            .pc-fade-effect div:nth-child(2) {
                animation-delay: -0.16s;
            }
            
            /* تحسينات الحركة */
            @keyframes pc-glow-pulse {
                0%, 100% {
                    opacity: 0.4;
                    transform: translate(-50%, -50%) scale(1);
                }
                50% {
                    opacity: 0.8;
                    transform: translate(-50%, -50%) scale(1.1);
                }
            }
            
            @keyframes pc-glow-spin {
                to {
                    transform: translate(-50%, -50%) rotate(360deg);
                }
            }
            
            @keyframes pc-shine-rotate {
                to {
                    transform: translate(-50%, -50%) rotate(360deg);
                }
            }
            
            @keyframes pc-pulse-outer {
                0% {
                    transform: translate(-50%, -50%) scale(1);
                    opacity: 0.3;
                }
                100% {
                    transform: translate(-50%, -50%) scale(1.5);
                    opacity: 0;
                }
            }
            
            @keyframes pc-pulse-inner {
                0% {
                    transform: translate(-50%, -50%) scale(1);
                    opacity: 0.6;
                }
                100% {
                    transform: translate(-50%, -50%) scale(1.8);
                    opacity: 0;
                }
            }
            
            @keyframes pc-fade-bounce {
                0%, 80%, 100% {
                    transform: scale(0);
                    opacity: 0.5;
                }
                40% {
                    transform: scale(1);
                    opacity: 1;
                }
            }
            
            /* ============================================
               تأثيرات التنقل السلس
               ============================================ */
            
            .pc-page-transition {
                animation: pc-page-fade-in 0.5s ease-out;
            }
            
            @keyframes pc-page-fade-in {
                from {
                    opacity: 0;
                    transform: translateY(10px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            /* ============================================
               تصميم متجاوب
               ============================================ */
            
            @media (max-width: 768px) {
                .pc-notify-container {
                    max-width: 320px;
                    padding: 0 15px;
                }
                
                .pc-notify {
                    padding: 16px;
                }
                
                .pc-notify-message {
                    padding-left: 40px;
                }
                
                .pc-loading-effect {
                    width: 80px;
                    height: 80px;
                }
            }
        `;
        document.head.appendChild(style);
    },
    
    // تطبيق جميع إعدادات الحماية
    applySecurity() {
        // حماية أدوات المطور
        if (this.config.security.disableDevTools) this.setupDevToolsProtection();
        
        // منع النقر الأيمن
        if (this.config.security.disableRightClick) this.disableRightClick();
        
        // منع النسخ
        if (this.config.security.disableCopy) this.disableCopy();
        
        // منع السحب والإفلات
        if (this.config.security.disableDragDrop) this.disableDragDrop();
    },
    
    // حماية أدوات المطور المتقدمة
    setupDevToolsProtection() {
        // منع فتح أدوات المطور
        document.addEventListener('keydown', (e) => {
            if (e.key === 'F12' || e.keyCode === 123) {
                e.preventDefault();
                this.warning('غير مسموح', 'فتح أدوات المطور غير مسموح به');
                this.logToDiscord('محاولة فتح أدوات المطور (F12)', 'warning');
                return false;
            }
            
            // منع مجموعة اختصارات DevTools
            if (e.ctrlKey && e.shiftKey) {
                if (['I', 'J', 'C', 'U'].includes(e.key)) {
                    e.preventDefault();
                    this.warning('تم المنع', `تم منع الاختصار Ctrl+Shift+${e.key}`);
                    return false;
                }
            }
            
            // منع Ctrl+S لحفظ الصفحة
            if (e.ctrlKey && e.key === 's') {
                e.preventDefault();
                this.info('غير ممكن', 'لا يمكن حفظ هذه الصفحة');
                return false;
            }
        });
        
        // كشف أدوات المطور المتقدمة
        const checkDevTools = () => {
            const threshold = 160;
            const widthThreshold = window.outerWidth - window.innerWidth > threshold;
            const heightThreshold = window.outerHeight - window.innerHeight > threshold;
            
            if (widthThreshold || heightThreshold) {
                this.logToDiscord('تم اكتشاف أدوات المطور المفتوحة', 'error');
                this.error('انتبه', 'تم اكتشاف أدوات المطور المفتوحة');
                
                // محاولة إغلاق الصفحة (اختياري)
                setTimeout(() => {
                    window.location.href = 'about:blank';
                }, 3000);
            }
        };
        
        // فحص دوري
        setInterval(checkDevTools, 1000);
        
        // كشف التلاعب بالنافذة
        let lastWidth = window.outerWidth;
        let lastHeight = window.outerHeight;
        
        setInterval(() => {
            if (window.outerWidth !== lastWidth || window.outerHeight !== lastHeight) {
                lastWidth = window.outerWidth;
                lastHeight = window.outerHeight;
                checkDevTools();
            }
        }, 500);
    },
    
    // منع النقر الأيمن
    disableRightClick() {
        document.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            this.info('غير مسموح', 'النقر الأيمن غير متاح');
            return false;
        });
    },
    
    // منع النسخ
    disableCopy() {
        document.addEventListener('copy', (e) => {
            e.preventDefault();
            this.info('ممنوع', 'نسخ النص غير مسموح');
            return false;
        });
        
        document.addEventListener('cut', (e) => {
            e.preventDefault();
            this.info('ممنوع', 'قص النص غير مسموح');
            return false;
        });
    },
    
    // منع السحب والإفلات
    disableDragDrop() {
        document.addEventListener('dragstart', (e) => {
            e.preventDefault();
            return false;
        });
        
        document.addEventListener('drop', (e) => {
            e.preventDefault();
            this.info('ممنوع', 'السحب والإفلات غير مسموح');
            return false;
        });
    },
    
    // إعداد نظام الإشعارات المتقدم
    setupNotifications() {
        const container = document.createElement('div');
        container.className = `pc-notify-container ${this.config.notifications.position}`;
        container.id = 'pc-notify-container';
        document.body.appendChild(container);
    },
    
    // عرض إشعار متقدم
    showNotification(type, title, message) {
        const container = document.getElementById('pc-notify-container');
        if (!container) return;
        
        // تحديد الحد الأقصى للإشعارات
        const notifications = container.querySelectorAll('.pc-notify');
        if (notifications.length >= this.config.notifications.maxVisible) {
            const oldest = notifications[0];
            this.removeNotificationElement(oldest);
        }
        
        const notifyId = 'pc-notify-' + Date.now();
        const icons = {
            success: '✓',
            error: '✕',
            warning: '!',
            info: 'ℹ'
        };
        
        const notify = document.createElement('div');
        notify.className = `pc-notify ${type}`;
        notify.id = notifyId;
        
        notify.innerHTML = `
            <button class="pc-notify-close" onclick="PC_SYSTEM.removeNotification('${notifyId}')">×</button>
            <div class="pc-notify-header">
                <div class="pc-notify-icon">${icons[type] || 'ℹ'}</div>
                <h3 class="pc-notify-title">${title}</h3>
            </div>
            <p class="pc-notify-message">${message}</p>
            <div class="pc-notify-progress">
                <div class="pc-notify-progress-bar" style="animation-duration: ${this.config.notifications.duration}ms"></div>
            </div>
        `;
        
        container.appendChild(notify);
        
        // تخزين الإشعار
        this.state.notifications.push({
            id: notifyId,
            type,
            title,
            message,
            timestamp: Date.now()
        });
        
        // إزالة تلقائية
        setTimeout(() => {
            this.removeNotification(notifyId);
        }, this.config.notifications.duration);
        
        return notifyId;
    },
    
    // إزالة إشعار
    removeNotification(id) {
        const notify = document.getElementById(id);
        if (notify) {
            notify.style.animation = 'pc-notify-exit 0.3s ease forwards';
            setTimeout(() => {
                if (notify.parentNode) {
                    notify.parentNode.removeChild(notify);
                }
                
                // إزالة من السجل
                this.state.notifications = this.state.notifications.filter(n => n.id !== id);
            }, 300);
        }
    },
    
    // إزالة عنصر الإشعار
    removeNotificationElement(element) {
        element.style.animation = 'pc-notify-exit 0.3s ease forwards';
        setTimeout(() => {
            if (element.parentNode) {
                element.parentNode.removeChild(element);
            }
        }, 300);
    },
    
    // إشعارات سريعة
    success(title, message) {
        return this.showNotification('success', title, message);
    },
    
    error(title, message) {
        return this.showNotification('error', title, message);
    },
    
    warning(title, message) {
        return this.showNotification('warning', title, message);
    },
    
    info(title, message) {
        return this.showNotification('info', title, message);
    },
    
    // إعداد نظام التحميل
    setupLoadingSystem() {
        // إنشاء عنصر التحميل
        const loading = document.createElement('div');
        loading.className = 'pc-loading';
        loading.id = 'pc-loading';
        
        let effectHTML = '';
        switch(this.config.loading.animation) {
            case 'glow':
                effectHTML = '<div class="pc-glow-effect"></div>';
                break;
            case 'shine':
                effectHTML = '<div class="pc-shine-effect"></div>';
                break;
            case 'pulse':
                effectHTML = '<div class="pc-pulse-effect"></div>';
                break;
            case 'fade':
                effectHTML = '<div class="pc-fade-effect"><div></div><div></div><div></div></div>';
                break;
            default:
                effectHTML = '<div class="pc-glow-effect"></div>';
        }
        
        loading.innerHTML = `
            ${this.config.loading.overlay ? '<div class="pc-loading-overlay"></div>' : ''}
            <div class="pc-loading-effect">
                ${effectHTML}
            </div>
        `;
        
        document.body.appendChild(loading);
        
        // إعداد التنقل بين الصفحات
        this.setupPageTransitions();
    },
    
    // إعداد انتقالات الصفحات
    setupPageTransitions() {
        // ربط جميع الروابط الداخلية
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a');
            
            if (link && link.href && 
                link.hostname === window.location.hostname && 
                !link.target && 
                !link.hasAttribute('data-no-transition')) {
                
                e.preventDefault();
                this.navigateToPage(link.href);
            }
        });
        
        // معالجة زر الرجوع/الأمام
        window.addEventListener('popstate', () => {
            this.showLoading();
            setTimeout(() => this.hideLoading(), 500);
        });
        
        // تأثير ظهور الصفحة
        document.body.classList.add('pc-page-transition');
    },
    
    // التنقل إلى صفحة جديدة
    navigateToPage(url) {
        if (this.state.pageLoading) return;
        
        this.state.pageLoading = true;
        
        // إظهار شاشة التحميل
        this.showLoading();
        
        // تسجيل التنقل
        this.logToDiscord(`المستخدم يتنقل إلى: ${url}`, 'info');
        
        // محاكاة التحميل ثم الانتقال
        setTimeout(() => {
            window.location.href = url;
        }, this.config.loading.duration);
    },
    
    // إظهار شاشة التحميل
    showLoading() {
        const loading = document.getElementById('pc-loading');
        if (loading) {
            loading.classList.add('active');
            this.state.pageLoading = true;
        }
    },
    
    // إخفاء شاشة التحميل
    hideLoading() {
        const loading = document.getElementById('pc-loading');
        if (loading) {
            loading.classList.remove('active');
            this.state.pageLoading = false;
        }
    },
    
    // تغيير نمط التحميل
    setLoadingAnimation(animation) {
        this.config.loading.animation = animation;
        
        const loading = document.getElementById('pc-loading');
        if (loading) {
            const effect = loading.querySelector('.pc-loading-effect');
            if (effect) {
                let effectHTML = '';
                switch(animation) {
                    case 'glow':
                        effectHTML = '<div class="pc-glow-effect"></div>';
                        break;
                    case 'shine':
                        effectHTML = '<div class="pc-shine-effect"></div>';
                        break;
                    case 'pulse':
                        effectHTML = '<div class="pc-pulse-effect"></div>';
                        break;
                    case 'fade':
                        effectHTML = '<div class="pc-fade-effect"><div></div><div></div><div></div></div>';
                        break;
                }
                
                effect.innerHTML = effectHTML;
            }
        }
    },
    
    // تغيير لون التحميل
    setLoadingColor(color) {
        this.config.loading.color = color;
        
        // تحديث الأنماط
        const style = document.createElement('style');
        style.id = 'pc-loading-color';
        style.textContent = `
            .pc-glow-effect::before { background: ${color}; }
            .pc-glow-effect::after { box-shadow: 0 0 40px ${color}, 0 0 60px ${color}, 0 0 80px ${color}; }
            .pc-shine-effect::before { background: conic-gradient(from 0deg, transparent, ${color}, transparent); }
            .pc-pulse-effect::before,
            .pc-pulse-effect::after { background: ${color}; }
            .pc-fade-effect div { background: ${color}; }
        `;
        
        const oldStyle = document.getElementById('pc-loading-color');
        if (oldStyle) oldStyle.remove();
        
        document.head.appendChild(style);
    },
    
    // التسجيل في Discord
    async logToDiscord(message, type = 'info') {
        if (!this.config.discordWebhook) return;
        
        try {
            const colors = {
                success: 5763719,   // أخضر فاتح
                error: 15548997,    // أحمر
                warning: 16776960,  // أصفر
                info: 5793266       // أزرق
            };
            
            const embed = {
                title: '🛡️ Perfect Community Security Log',
                description: message,
                color: colors[type] || 3447003,
                timestamp: new Date().toISOString(),
                fields: [
                    {
                        name: '📄 الصفحة',
                        value: this.state.currentPage,
                        inline: true
                    },
                    {
                        name: '🌐 الرابط',
                        value: window.location.href,
                        inline: true
                    },
                    {
                        name: '🕒 الوقت',
                        value: new Date().toLocaleString('ar-SA'),
                        inline: true
                    },
                    {
                        name: '📍 IP',
                        value: 'جاري التتبع...',
                        inline: true
                    },
                    {
                        name: '🌍 المتصفح',
                        value: navigator.userAgent.substring(0, 100),
                        inline: false
                    }
                ],
                footer: {
                    text: 'Perfect Community Security System v2.0'
                }
            };
            
            const response = await fetch(this.config.discordWebhook, {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({ 
                    embeds: [embed],
                    username: 'Perfect Community',
                    avatar_url: 'https://cdn-icons-png.flaticon.com/512/1146/1146869.png'
                })
            });
            
            return response.ok;
        } catch (error) {
            if (this.config.debugMode) {
                console.error('Webhook Error:', error);
            }
            return false;
        }
    },
    
    // إعداد التسجيل والتتبع
    setupLogging() {
        // تسجيل دخول المستخدم
        this.logToDiscord(`🔓 دخول مستخدم جديد - ${this.state.currentPage}`, 'info');
        
        // تسجيل الأخطاء
        window.addEventListener('error', (event) => {
            const errorMsg = event.message || 'خطأ غير معروف';
            const errorSrc = event.filename || 'مصدر غير معروف';
            const errorLine = event.lineno || 'سطر غير معروف';
            
            this.logToDiscord(`❌ خطأ في الصفحة: ${errorMsg}\n📍 المصدر: ${errorSrc}:${errorLine}`, 'error');
            this.error('خطأ في النظام', 'حدث خطأ غير متوقع، تم تسجيله');
        });
        
        // تسجيل الأداء
        if ('performance' in window) {
            window.addEventListener('load', () => {
                setTimeout(() => {
                    const perf = performance.getEntriesByType('navigation')[0];
                    if (perf) {
                        const loadTime = Math.round(perf.loadEventEnd);
                        const domTime = Math.round(perf.domContentLoadedEventEnd);
                        
                        this.logToDiscord(`⚡ أداء الصفحة:\n• التحميل الكامل: ${loadTime}ms\n• تحميل DOM: ${domTime}ms`, 'info');
                        
                        if (loadTime > 3000) {
                            this.warning('تحميل بطيء', 'وقت تحميل الصفحة أبطأ من المعتاد');
                        }
                    }
                }, 1000);
            });
        }
        
        // تسجيل إغلاق الصفحة
        window.addEventListener('beforeunload', () => {
            this.logToDiscord(`👋 مغادرة المستخدم - ${this.state.currentPage}`, 'info');
        });
        
        // تسجيل تغيير الحجم
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                this.logToDiscord(`📱 تغيير حجم الشاشة إلى: ${window.innerWidth}x${window.innerHeight}`, 'info');
            }, 500);
        });
    },
    
    // تحسينات إضافية
    clearNotifications() {
        const container = document.getElementById('pc-notify-container');
        if (container) {
            const notifications = container.querySelectorAll('.pc-notify');
            notifications.forEach(notify => {
                this.removeNotificationElement(notify);
            });
        }
        this.state.notifications = [];
    },
    
    getNotifications() {
        return [...this.state.notifications];
    },
    
    // حماية إضافية: كشف تغيير DOM
    setupDOMMonitoring() {
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
                    mutation.addedNodes.forEach((node) => {
                        if (node.nodeType === 1 && node.tagName === 'SCRIPT') {
                            this.logToDiscord('⚠️ كشف إضافة سكريبت جديد إلى الصفحة', 'warning');
                            this.warning('تحذير أمني', 'تم اكتشاف تغيير في محتوى الصفحة');
                        }
                    });
                }
            });
        });
        
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    },
    
    // فحص النظام
    systemCheck() {
        const checks = {
            cookies: navigator.cookieEnabled,
            javascript: true,
            online: navigator.onLine,
            secure: window.location.protocol === 'https:',
            screen: `${screen.width}x${screen.height}`,
            language: navigator.language
        };
        
        this.info('فحص النظام', 'جاري التحقق من إعدادات النظام...');
        
        setTimeout(() => {
            const status = Object.values(checks).every(v => v !== false);
            if (status) {
                this.success('النظام سليم', 'جميع الفحوصات مكتملة بنجاح');
            } else {
                this.warning('مشكلة في النظام', 'بعض الفحوصات لم تكتمل');
            }
        }, 1000);
        
        return checks;
    }
};

// التهيئة السريعة
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(() => PC_SYSTEM.init(), 100);
    });
} else {
    setTimeout(() => PC_SYSTEM.init(), 100);
}

// تصدير النظام
window.PC_SYSTEM = PC_SYSTEM;

// واجهة استخدام مباشرة
window.PCS = {
    success: (t, m) => PC_SYSTEM.success(t, m),
    error: (t, m) => PC_SYSTEM.error(t, m),
    warning: (t, m) => PC_SYSTEM.warning(t, m),
    info: (t, m) => PC_SYSTEM.info(t, m),
    showLoading: () => PC_SYSTEM.showLoading(),
    hideLoading: () => PC_SYSTEM.hideLoading(),
    systemCheck: () => PC_SYSTEM.systemCheck()
};

// إظهار رسالة ترحيبية
setTimeout(() => {
    if (window.PC_SYSTEM && PC_SYSTEM.state.initialized) {

    }
}, 1500);