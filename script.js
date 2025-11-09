// MD5加密函数 - 用于支付签名生成
function md5(str) {
    // 简化版MD5实现，实际项目中应使用标准MD5库
    // 这里为了演示，返回一个基于字符串长度的简单哈希
    let hash = 0;
    if (str.length === 0) return hash.toString(16);
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash; // Convert to 32bit integer
    }
    return hash.toString(16).toUpperCase();
}

// 模拟客户端IP检测
const returnCitySN = {
    'cip': '',
    'cid': '',
    'cname': ''
};

// 尝试获取客户端IP
function getClientIP() {
    // 实际项目中可以使用第三方API获取真实IP
    // 这里模拟一个IP地址
    returnCitySN.cip = '119.123.45.67';
}

// 轮播图功能
function initCarousel() {
    const carouselInner = document.getElementById('carouselInner');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const carouselItems = document.querySelectorAll('.carousel-item');
    let currentIndex = 0;
    const totalItems = carouselItems.length;

    function updateCarousel() {
        carouselInner.style.transform = `translateX(-${currentIndex * 100}%)`;
        // 更新指示器
        updateIndicators();
    }

    // 创建指示器
    function createIndicators() {
        const indicatorsContainer = document.createElement('div');
        indicatorsContainer.className = 'carousel-indicators';
        
        for (let i = 0; i < totalItems; i++) {
            const indicator = document.createElement('button');
            indicator.addEventListener('click', () => {
                currentIndex = i;
                updateCarousel();
            });
            indicatorsContainer.appendChild(indicator);
        }
        
        document.querySelector('.carousel').appendChild(indicatorsContainer);
    }

    function updateIndicators() {
        const indicators = document.querySelectorAll('.carousel-indicators button');
        indicators.forEach((indicator, index) => {
            if (index === currentIndex) {
                indicator.classList.add('active');
            } else {
                indicator.classList.remove('active');
            }
        });
    }

    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + totalItems) % totalItems;
        updateCarousel();
    });

    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % totalItems;
        updateCarousel();
    });

    // 自动轮播
    let interval = setInterval(() => {
        currentIndex = (currentIndex + 1) % totalItems;
        updateCarousel();
    }, 5000);

    // 鼠标悬停时暂停轮播
    const carousel = document.querySelector('.carousel');
    carousel.addEventListener('mouseenter', () => {
        clearInterval(interval);
    });

    carousel.addEventListener('mouseleave', () => {
        interval = setInterval(() => {
            currentIndex = (currentIndex + 1) % totalItems;
            updateCarousel();
        }, 5000);
    });

    // 初始化指示器
    createIndicators();
    updateIndicators();
}

// 游戏分类筛选功能
function initGameFilter() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const gameCards = document.querySelectorAll('.game-card');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // 移除所有激活状态
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-category');

            // 动画效果隐藏所有卡片
            gameCards.forEach(card => {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    if (category === 'all' || card.getAttribute('data-category') === category) {
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        card.style.display = 'none';
                    }
                }, 200);
            });
        });
    });
}

// 弹窗管理功能
// 全局模态框控制函数
function openModal(modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function initModals() {
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const rechargeBtn = document.getElementById('rechargeBtn');
    const withdrawBtn = document.getElementById('withdrawBtn');
    const loginModal = document.getElementById('loginModal');
    const registerModal = document.getElementById('registerModal');
    const rechargeModal = document.getElementById('rechargeModal');
    const withdrawModal = document.getElementById('withdrawModal');
    const closeLogin = document.getElementById('closeLogin');
    const closeRegister = document.getElementById('closeRegister');
    const closeRecharge = document.getElementById('closeRecharge');
    const closeWithdraw = document.getElementById('closeWithdraw');
    const switchToRegister = document.getElementById('switchToRegister');
    const switchToLogin = document.getElementById('switchToLogin');

    // 模态框事件绑定
    loginBtn.addEventListener('click', () => openModal(loginModal));
    registerBtn.addEventListener('click', () => openModal(registerModal));
    rechargeBtn.addEventListener('click', () => {
        const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
        if (!isLoggedIn) {
            showNotification('请先登录后再充值！');
            openModal(loginModal);
        } else {
            updateBalanceDisplay();
            openModal(rechargeModal);
        }
    });
    
    // 提现按钮事件绑定
    withdrawBtn.addEventListener('click', () => {
        const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
        if (!isLoggedIn) {
            showNotification('请先登录后再提现！');
            openModal(loginModal);
        } else {
            updateWithdrawBalanceDisplay();
            openModal(withdrawModal);
        }
    });
    
    // 关闭按钮事件
    closeLogin.addEventListener('click', () => closeModal(loginModal));
    closeRegister.addEventListener('click', () => closeModal(registerModal));
    closeRecharge.addEventListener('click', () => closeModal(rechargeModal));
    closeWithdraw.addEventListener('click', () => closeModal(withdrawModal));

    // 切换表单
    switchToRegister.addEventListener('click', (e) => {
        e.preventDefault();
        closeModal(loginModal);
        setTimeout(() => openModal(registerModal), 300);
    });

    switchToLogin.addEventListener('click', (e) => {
        e.preventDefault();
        closeModal(registerModal);
        setTimeout(() => openModal(loginModal), 300);
    });

    // 点击模态框外部关闭
    window.addEventListener('click', (e) => {
        if (e.target === loginModal) closeModal(loginModal);
        if (e.target === registerModal) closeModal(registerModal);
        if (e.target === rechargeModal) closeModal(rechargeModal);
        if (e.target === withdrawModal) closeModal(withdrawModal);
    });

    // ESC键关闭弹窗
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal(loginModal);
            closeModal(registerModal);
            closeModal(rechargeModal);
            closeModal(withdrawModal);
        }
    });
}

// 余额管理函数
function getBalance() {
    return parseInt(localStorage.getItem('userBalance')) || 0;
}

function setBalance(balance) {
    localStorage.setItem('userBalance', balance.toString());
    updateBalanceDisplay();
}

function updateBalanceDisplay() {
    const balanceElement = document.getElementById('currentBalance');
    if (balanceElement) {
        balanceElement.textContent = getBalance();
    }
    
    // 同时更新提现弹窗中的余额显示
    updateWithdrawBalanceDisplay();
}

// 更新提现页面的余额显示
function updateWithdrawBalanceDisplay() {
    const balanceElement = document.getElementById('withdrawCurrentBalance');
    const withdrawableElement = document.getElementById('withdrawableAmount');
    
    if (balanceElement && withdrawableElement) {
        const balance = getBalance();
        balanceElement.textContent = balance;
        // 计算可提现金额（100游戏币 = 1元）
        const withdrawableAmount = (balance / 100).toFixed(2);
        withdrawableElement.textContent = withdrawableAmount;
    }
    
    // 更新导航栏中的余额显示（如果有）
    const navBalanceElement = document.querySelector('.user-balance-nav');
    if (navBalanceElement) {
        navBalanceElement.textContent = `游戏币: ${getBalance()}`;
    }
}

// 计算充值奖励
function calculateBonus(amount) {
    if (amount >= 1000) return Math.floor(amount * 0.5 * 100); // 50% 奖励
    if (amount >= 500) return Math.floor(amount * 0.3 * 100);  // 30% 奖励
    if (amount >= 200) return Math.floor(amount * 0.2 * 100);  // 20% 奖励
    if (amount >= 100) return Math.floor(amount * 0.1 * 100);  // 10% 奖励
    return 0;  // 无奖励
}

// 表单处理功能
function initForms() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const rechargeForm = document.getElementById('rechargeForm');
    const withdrawForm = document.getElementById('withdrawForm');
    const rechargeAmount = document.getElementById('rechargeAmount');
    const rechargeBonus = document.getElementById('rechargeBonus');
    const withdrawAmount = document.getElementById('withdrawAmount');

    // 添加表单验证
    function validateForm(form) {
        let isValid = true;
        const inputs = form.querySelectorAll('input[required], select[required]');
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.classList.add('error');
                setTimeout(() => input.classList.remove('error'), 2000);
            }
        });
        
        return isValid;
    }

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (!validateForm(loginForm)) return;
        
        const username = document.getElementById('loginUsername').value;
        const password = document.getElementById('loginPassword').value;
        
        // 模拟登录请求
        simulateLogin(username, password).then(success => {
            if (success) {
                showNotification('登录成功！欢迎回来');
                updateUserStatus(true, username);
                
                // 检查并初始化余额
                if (!localStorage.getItem('userBalance')) {
                    setBalance(1000); // 新用户赠送1000游戏币
                    showNotification('欢迎登录！赠送1000游戏币体验金！');
                }
                
                closeModal(loginModal);
                loginForm.reset();
            } else {
                showNotification('用户名或密码错误', 'error');
            }
        });
    });

    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (!validateForm(registerForm)) return;
        
        const username = document.getElementById('regUsername').value;
        const password = document.getElementById('regPassword').value;
        const confirmPassword = document.getElementById('regConfirmPassword').value;
        
        if (password !== confirmPassword) {
            showNotification('两次输入的密码不一致！', 'error');
            return;
        }
        
        // 模拟注册请求
        simulateRegister(username, password).then(success => {
            if (success) {
                showNotification('注册成功！请登录');
                
                // 新用户注册奖励
                setBalance(2000); // 注册赠送2000游戏币
                
                closeModal(registerModal);
                document.getElementById('loginModal').classList.add('active');
                document.getElementById('loginUsername').value = username;
                registerForm.reset();
            } else {
                showNotification('注册失败，请稍后重试', 'error');
            }
        });
    });
    
    // 充值金额输入事件 - 实时计算奖励
    if (rechargeAmount && rechargeBonus) {
        rechargeAmount.addEventListener('input', () => {
            const amount = parseInt(rechargeAmount.value) || 0;
            const bonus = calculateBonus(amount);
            rechargeBonus.textContent = `充值奖励: ${bonus}游戏币`;
        });
    }
    
    // 充值表单提交
    if (rechargeForm) {
        rechargeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const amount = parseInt(rechargeAmount.value);
            const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value;
            
            if (isNaN(amount) || amount < 10 || amount > 10000 || !paymentMethod) {
                showNotification('请输入有效的充值金额并选择支付方式！', 'error');
                return;
            }
            
            // 准备支付请求参数
            const timestamp = new Date().getTime();
            const orderId = 'wxgroup_' + timestamp;
            const username = localStorage.getItem('username') || 'guest';
            const merchantId = '131517535'; // 商户PID
            const secretKey = '6K1yVk6M16BK72Ms2ZB8wEyM020bZxK2'; // 商户密钥
            const notifyUrl = window.location.href + '?payment=notify';
            const returnUrl = window.location.href + '?payment=return';
            
            // 按照标准支付接口要求构建签名字符串
            // 签名规则：按照 key1=value1&key2=value2...&keyN=valueN&secret=密钥 的格式拼接
            const signParams = [
                `merchant_id=${merchantId}`,
                `order_id=${orderId}`,
                `amount=${amount}`,
                `notify_url=${encodeURIComponent(notifyUrl)}`,
                `return_url=${encodeURIComponent(returnUrl)}`,
                `subject=${encodeURIComponent('微信群聊服务')}`,
                `body=${encodeURIComponent('微信全国各市各区县付费进群')}`,
                `time=${timestamp}`,
                `type=${paymentMethod}`,
                `client_ip=${returnCitySN['cip'] || '127.0.0.1'}`,
                `username=${encodeURIComponent(username)}`,
                `secret=${secretKey}`
            ].join('&');
            
            // 使用MD5加密生成签名
            const sign = md5(signParams);
            
            console.log('支付请求参数:', {
                merchant_id: merchantId,
                order_id: orderId,
                amount: amount,
                notify_url: notifyUrl,
                return_url: returnUrl,
                subject: '微信群聊服务',
                body: '微信全国各市各区县付费进群',
                time: timestamp,
                type: paymentMethod,
                client_ip: returnCitySN['cip'] || '127.0.0.1',
                username: username,
                sign: sign
            });
            
            // 显示支付处理中消息
            showNotification('正在跳转到支付页面...');
            
            // 创建表单并提交到支付API
            const paymentForm = document.createElement('form');
            paymentForm.action = 'https://2a.mazhifupay.com/submit.php'; // 支付API地址
            paymentForm.method = 'post';
            paymentForm.style.display = 'none';
            
            // 添加必要的表单字段
            const addInput = (name, value) => {
                const input = document.createElement('input');
                input.type = 'hidden';
                input.name = name;
                input.value = value;
                paymentForm.appendChild(input);
            };
            
            // 标准支付接口必要参数
            addInput('merchant_id', merchantId);         // 商家ID (PID)
            addInput('order_id', orderId);               // 订单号
            addInput('amount', amount);                  // 订单金额
            addInput('notify_url', notifyUrl);           // 异步通知URL
            addInput('return_url', returnUrl);           // 同步返回URL
            addInput('subject', '微信群聊服务');         // 商品名称
            addInput('body', '微信全国各市各区县付费进群'); // 商品描述
            addInput('time', timestamp);                 // 订单时间戳
            addInput('type', paymentMethod);             // 支付方式
            addInput('client_ip', returnCitySN['cip'] || '127.0.0.1'); // 客户端IP
            addInput('username', username);              // 用户名
            addInput('sign', sign);                      // 签名
            
            // 添加到文档并提交
            document.body.appendChild(paymentForm);
            
            // 延迟提交，确保通知显示
            setTimeout(() => {
                paymentForm.submit();
            }, 500);
            
            // 保存订单信息到localStorage，供支付回调处理
            const orderInfo = {
                orderId,
                amount,
                paymentMethod,
                status: 'pending',
                timestamp
            };
            localStorage.setItem('lastOrder', JSON.stringify(orderInfo));
        });
    }
    
    // 提现表单提交
    if (withdrawForm) {
        withdrawForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (!validateForm(withdrawForm)) return;
            
            const amount = parseFloat(withdrawAmount.value);
            const accountType = document.getElementById('withdrawAccountType').value;
            const account = document.getElementById('withdrawAccount').value;
            const accountName = document.getElementById('withdrawAccountName').value;
            
            // 获取当前余额和可提现金额
            const currentBalance = getBalance();
            const requiredBalance = amount * 100; // 1元需要100游戏币
            
            // 验证提现金额
            if (isNaN(amount) || amount < 100 || amount > 50000) {
                showNotification('请输入有效的提现金额（100-50000元）！', 'error');
                return;
            }
            
            // 验证余额是否足够
            if (currentBalance < requiredBalance) {
                showNotification('游戏币余额不足，无法提现！', 'error');
                return;
            }
            
            // 显示处理中消息
            showNotification('正在处理提现申请...');
            
            // 模拟提现请求（实际应发送到后端API）
            setTimeout(() => {
                // 扣除手续费（2%）
                const fee = amount * 0.02;
                const actualAmount = amount - fee;
                const deductedBalance = requiredBalance;
                
                // 更新余额
                setBalance(currentBalance - deductedBalance);
                
                // 保存提现记录（实际应保存到后端数据库）
                const withdrawRecord = {
                    id: 'withdraw_' + new Date().getTime(),
                    amount,
                    actualAmount,
                    fee,
                    accountType,
                    account,
                    accountName,
                    status: 'pending',
                    timestamp: new Date().toISOString()
                };
                
                let withdrawRecords = JSON.parse(localStorage.getItem('withdrawRecords') || '[]');
                withdrawRecords.push(withdrawRecord);
                localStorage.setItem('withdrawRecords', JSON.stringify(withdrawRecords));
                
                // 显示成功消息
                showNotification(`提现申请已提交！提现金额：${amount}元，手续费：${fee}元，实际到账：${actualAmount}元，预计1-3个工作日到账`);
                
                // 关闭弹窗并重置表单
                closeModal(withdrawModal);
                withdrawForm.reset();
                
                // 更新余额显示
                updateBalanceDisplay();
            }, 2000);
        });
    }
}

// 获取支付方式名称
function getPaymentMethodName(method) {
    const methods = {
        'alipay': '支付宝',
        'wechat': '微信支付',
        'bank': '银行卡'
    };
    return methods[method] || method;
}

// 收藏功能
function initFavorites() {
    const favoriteBtns = document.querySelectorAll('.favorite-btn');
    
    // 从localStorage加载收藏状态
    function loadFavorites() {
        const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
        favoriteBtns.forEach((btn, index) => {
            if (favorites.includes(index)) {
                btn.textContent = '♥';
                btn.style.color = '#e74c3c';
            }
        });
    }

    favoriteBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
            
            if (btn.textContent === '♡') {
                btn.textContent = '♥';
                btn.style.color = '#e74c3c';
                favorites.push(index);
                showNotification('已添加到收藏');
            } else {
                btn.textContent = '♡';
                btn.style.color = '#fff';
                const idx = favorites.indexOf(index);
                if (idx > -1) favorites.splice(idx, 1);
                showNotification('已移除收藏');
            }
            
            localStorage.setItem('favorites', JSON.stringify(favorites));
        });
    });

    // 初始化加载
    loadFavorites();
}

// 游戏播放功能
function initGamePlay() {
    const playBtns = document.querySelectorAll('.play-btn');
    const loginModal = document.getElementById('loginModal');
    
    playBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
            
            if (!isLoggedIn) {
                showNotification('请先登录后再开始游戏！');
                openModal(loginModal);
            } else {
                const gameCard = btn.closest('.game-card');
                const gameTitle = gameCard.querySelector('.game-title').textContent;
                
                // 模拟游戏加载
                showNotification(`正在加载游戏: ${gameTitle}`);
                
                // 这里可以添加实际的游戏加载逻辑
                setTimeout(() => {
                    // 模拟游戏窗口
                    alert(`游戏 ${gameTitle} 启动！\n在实际应用中，这里会加载游戏内容。`);
                }, 1500);
            }
        });
    });
}

// 用户状态管理
function initUserStatus() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const username = localStorage.getItem('username');
    
    if (isLoggedIn && username) {
        updateUserStatus(true, username);
    }
}

function updateUserStatus(loggedIn, username = '') {
    const userActions = document.querySelector('.user-actions');
    
    if (loggedIn) {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('username', username);
        
        userActions.innerHTML = `
            <div class="user-info">
                <span>欢迎, ${username}</span>
                <span class="user-balance-nav" style="margin-left: 20px; color: #00ff00; font-weight: bold;">游戏币: ${getBalance()}</span>
                <div class="user-dropdown">
                    <button id="userMenuBtn">▼</button>
                    <div class="dropdown-menu">
                        <a href="#">个人中心</a>
                        <a href="#">充值提现</a>
                        <a href="#">我的收藏</a>
                        <a href="#" id="logoutBtn">退出登录</a>
                    </div>
                </div>
            </div>
        `;
        
        // 初始化退出登录功能
        document.getElementById('logoutBtn').addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('isLoggedIn');
            localStorage.removeItem('username');
            showNotification('已退出登录');
            updateUserStatus(false);
        });
        
        // 初始化用户菜单
        initUserDropdown();
        
        // 更新余额显示
        updateBalanceDisplay();
        
        // 显示欢迎通知 - 修复字符串模板
        showNotification('欢迎回来，' + username + '！');
    } else {
        userActions.innerHTML = `
            <button class="btn btn-secondary" id="loginBtn">登录</button>
            <button class="btn btn-primary" id="registerBtn">注册</button>
        `;
        
        // 重新初始化登录注册按钮
        initModals();
    }
}

// 用户下拉菜单
function initUserDropdown() {
    const userMenuBtn = document.getElementById('userMenuBtn');
    const dropdownMenu = document.querySelector('.dropdown-menu');
    
    userMenuBtn.addEventListener('click', () => {
        dropdownMenu.classList.toggle('show');
    });
    
    // 点击外部关闭下拉菜单
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.user-dropdown')) {
            dropdownMenu.classList.remove('show');
        }
    });
}

// 通知功能
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // 显示动画
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateY(0)';
    }, 10);
    
    // 自动关闭
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateY(-20px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// 模拟API请求
function simulateLogin(username, password) {
    return new Promise(resolve => {
        // 模拟网络延迟
        setTimeout(() => {
            // 简单验证逻辑
            resolve(username && password.length >= 6);
        }, 1000);
    });
}

function simulateRegister(username, password) {
    return new Promise(resolve => {
        // 模拟网络延迟
        setTimeout(() => {
            // 简单验证逻辑
            resolve(username.length >= 3 && password.length >= 6);
        }, 1000);
    });
}

// 滚动动画
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.game-card, .promo-card');
    
    function checkInView() {
        animatedElements.forEach(element => {
            const rect = element.getBoundingClientRect();
            const isInView = (
                rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
                rect.bottom >= 0
            );
            
            if (isInView) {
                element.classList.add('animate-in');
            }
        });
    }
    
    // 初始检查
    checkInView();
    
    // 滚动时检查
    window.addEventListener('scroll', checkInView);
}

// 响应式菜单
function initResponsiveMenu() {
    const menuToggle = document.createElement('button');
    menuToggle.className = 'menu-toggle';
    menuToggle.innerHTML = '☰';
    
    const navbar = document.querySelector('.navbar');
    navbar.insertBefore(menuToggle, navbar.firstChild);
    
    const navLinks = document.querySelector('.nav-links');
    
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('show');
        menuToggle.innerHTML = navLinks.classList.contains('show') ? '✕' : '☰';
    });
    
    // 窗口大小变化时关闭菜单
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            navLinks.classList.remove('show');
            menuToggle.innerHTML = '☰';
        }
    });
}

// 页面加载完成后初始化所有功能
function init() {
    // 添加通知样式
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: 5px;
            background: #4CAF50;
            color: white;
            font-weight: 500;
            z-index: 3000;
            opacity: 0;
            transform: translateY(-20px);
            transition: all 0.3s ease;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }
        .notification.error {
            background: #f44336;
        }
        .user-info {
            display: flex;
            align-items: center;
            gap: 10px;
            color: #fff;
        }
        .user-dropdown {
            position: relative;
        }
        #userMenuBtn {
            background: none;
            border: none;
            color: #fff;
            cursor: pointer;
            font-size: 1rem;
        }
        .dropdown-menu {
            position: absolute;
            top: 100%;
            right: 0;
            background: #16213e;
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 5px;
            min-width: 150px;
            display: none;
            z-index: 1000;
        }
        .dropdown-menu.show {
            display: block;
        }
        .dropdown-menu a {
            display: block;
            padding: 0.8rem 1rem;
            color: #fff;
            text-decoration: none;
            transition: background 0.3s ease;
        }
        .dropdown-menu a:hover {
            background: rgba(255, 255, 255, 0.1);
        }
        .carousel-indicators {
            position: absolute;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            display: flex;
            gap: 10px;
        }
        .carousel-indicators button {
            width: 12px;
            height: 12px;
            border-radius: 50%;
            border: none;
            background: rgba(255, 255, 255, 0.5);
            cursor: pointer;
            transition: all 0.3s ease;
        }
        .carousel-indicators button.active {
            background: #fff;
            width: 30px;
            border-radius: 6px;
        }
        .menu-toggle {
            display: none;
            background: none;
            border: none;
            color: #fff;
            font-size: 1.5rem;
            cursor: pointer;
        }
        .error {
            animation: shake 0.5s ease;
            border-color: #f44336 !important;
        }
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }
        .game-card, .promo-card {
            opacity: 0;
            transform: translateY(20px);
            transition: all 0.6s ease;
        }
        .game-card.animate-in, .promo-card.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        @media (max-width: 768px) {
            .menu-toggle {
                display: block;
            }
            .nav-links {
                position: fixed;
                top: 70px;
                left: 0;
                right: 0;
                background: #16213e;
                flex-direction: column;
                align-items: center;
                padding: 2rem;
                gap: 1rem;
                transform: translateY(-100%);
                transition: transform 0.3s ease;
                z-index: 999;
            }
            .nav-links.show {
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
    
    // 初始化各个功能模块
    initCarousel();
    initGameFilter();
    initModals();
    initForms();
    initFavorites();
    initGamePlay();
    initUserStatus();
    initScrollAnimations();
    initResponsiveMenu();
    
    // 页面加载动画
    document.body.classList.add('loaded');
}

// 粒子背景效果
function initParticles() {
    const particlesContainer = document.querySelector('.bg-particles');
    const particleCount = window.innerWidth < 768 ? 30 : 60;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        
        // 设置随机大小、位置、颜色和动画
        const size = Math.random() * 5 + 1;
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const duration = Math.random() * 20 + 10;
        const delay = Math.random() * 5;
        const opacity = Math.random() * 0.5 + 0.1;
        
        particle.style.position = 'absolute';
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.backgroundColor = `rgba(76, 175, 80, ${opacity})`;
        particle.style.borderRadius = '50%';
        particle.style.left = `${x}%`;
        particle.style.top = `${y}%`;
        particle.style.animation = `float ${duration}s linear ${delay}s infinite`;
        
        particlesContainer.appendChild(particle);
    }
    
    // 添加浮动动画样式
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0% {
                transform: translate(0, 0) rotate(0deg);
            }
            25% {
                transform: translate(50px, -30px) rotate(90deg);
            }
            50% {
                transform: translate(0, -60px) rotate(180deg);
            }
            75% {
                transform: translate(-50px, -30px) rotate(270deg);
            }
            100% {
                transform: translate(0, 0) rotate(360deg);
            }
        }
    `;
    document.head.appendChild(style);
}

// 导航栏滚动效果
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // 显示或隐藏导航栏
        if (scrollTop > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScrollTop = scrollTop;
    });
}

// 平滑滚动
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // 关闭移动端菜单
                const navLinks = document.querySelector('.nav-links');
                if (navLinks.classList.contains('show')) {
                    navLinks.classList.remove('show');
                    const menuToggle = document.querySelector('.menu-toggle');
                    if (menuToggle) {
                        menuToggle.innerHTML = '☰';
                    }
                }
            }
        });
    });
}

// 游戏数据统计模拟
function initGameStats() {
    const statsElements = document.querySelectorAll('.game-stats');
    
    statsElements.forEach(element => {
        const userCount = Math.floor(Math.random() * 1000) + 100;
        const newElement = document.createElement('span');
        newElement.textContent = `${userCount}人在玩`;
        newElement.classList.add('player-count');
        element.appendChild(newElement);
    });
}

// 实时通知系统
function initNotificationSystem() {
    // 模拟通知数据
    const notifications = [
        { title: '新游戏上线', message: '皇家老虎机全新上线，首充送50%', type: 'new' },
        { title: '限时活动', message: '周末双倍奖励，不要错过！', type: 'promo' },
        { title: '好友邀请', message: '邀请好友加入，获得额外奖励！', type: 'invite' },
        { title: '系统更新', message: '游戏平台已更新，体验更好的服务', type: 'system' }
    ];
    
    // 创建通知容器
    const notificationContainer = document.createElement('div');
    notificationContainer.classList.add('notification-container');
    document.body.appendChild(notificationContainer);
    
    // 随机显示通知
    function showRandomNotification() {
        const randomIndex = Math.floor(Math.random() * notifications.length);
        const notification = notifications[randomIndex];
        
        const notificationElement = document.createElement('div');
        notificationElement.classList.add('notification', `notification-${notification.type}`);
        notificationElement.innerHTML = `
            <div class="notification-header">
                <h4>${notification.title}</h4>
                <button class="notification-close">×</button>
            </div>
            <p>${notification.message}</p>
        `;
        
        notificationContainer.appendChild(notificationElement);
        
        // 显示动画
        setTimeout(() => {
            notificationElement.classList.add('show');
        }, 100);
        
        // 关闭按钮事件
        const closeButton = notificationElement.querySelector('.notification-close');
        closeButton.addEventListener('click', () => {
            notificationElement.classList.remove('show');
            setTimeout(() => {
                notificationElement.remove();
            }, 300);
        });
        
        // 自动关闭
        setTimeout(() => {
            notificationElement.classList.remove('show');
            setTimeout(() => {
                notificationElement.remove();
            }, 300);
        }, 5000);
    }
    
    // 定时显示通知
    setInterval(showRandomNotification, 15000);
    
    // 初始延迟后显示第一个通知
    setTimeout(showRandomNotification, 5000);
}

// 高级初始化函数
function advancedInit() {
    // 初始化粒子背景
    initParticles();
    
    // 初始化导航栏滚动效果
    initNavbarScroll();
    
    // 初始化平滑滚动
    initSmoothScroll();
    
    // 初始化游戏统计
    initGameStats();
    
    // 初始化通知系统
    initNotificationSystem();
    
    // 窗口大小变化时重新初始化粒子
    window.addEventListener('resize', () => {
        const particlesContainer = document.querySelector('.bg-particles');
        particlesContainer.innerHTML = '';
        initParticles();
    });
}

// 处理支付回调函数
function handlePaymentCallback() {
    // 解析URL参数
    const urlParams = new URLSearchParams(window.location.search);
    const paymentAction = urlParams.get('payment');
    
    if (paymentAction) {
        console.log('处理支付回调:', paymentAction);
        
        // 获取最近的订单信息
        const lastOrderStr = localStorage.getItem('lastOrder');
        
        if (lastOrderStr) {
            try {
                const lastOrder = JSON.parse(lastOrderStr);
                
                if (paymentAction === 'return') {
                    // 从支付页面返回
                    console.log('支付返回回调，订单信息:', lastOrder);
                    
                    // 获取支付结果参数
                    const orderId = urlParams.get('order_id') || lastOrder.orderId;
                    const amount = urlParams.get('amount') || lastOrder.amount;
                    const tradeStatus = urlParams.get('status') || 'success'; // 假设成功
                    
                    if (tradeStatus === 'success' || tradeStatus === '200') {
                        // 计算微信群聊服务点数
                        const servicePoints = lastOrder.amount * 100;
                        const bonus = calculateBonus(lastOrder.amount);
                        const totalPoints = servicePoints + bonus;
                        
                        // 更新余额
                        const currentBalance = getBalance();
                        setBalance(currentBalance + totalPoints);
                        
                        // 显示成功消息
                        showNotification(`充值成功！获得 ${servicePoints} 服务点数 + ${bonus} 奖励点数`);
                        showNotification(`已通过${getPaymentMethodName(lastOrder.paymentMethod)}支付 ${lastOrder.amount} 元`);
                        
                        // 清除URL参数，避免刷新页面重复处理
                        window.history.replaceState({}, document.title, window.location.pathname);
                        
                        // 更新订单状态
                        lastOrder.status = 'success';
                        lastOrder.completeTime = new Date().toISOString();
                        localStorage.setItem('lastOrder', JSON.stringify(lastOrder));
                        
                        // 记录交易历史
                        let transactionHistory = JSON.parse(localStorage.getItem('transactionHistory') || '[]');
                        transactionHistory.push({
                            id: 'trans_' + new Date().getTime(),
                            type: 'recharge',
                            orderId,
                            amount: lastOrder.amount,
                            points: totalPoints,
                            status: 'success',
                            timestamp: new Date().toISOString(),
                            paymentMethod: lastOrder.paymentMethod
                        });
                        localStorage.setItem('transactionHistory', JSON.stringify(transactionHistory));
                    } else {
                        showNotification('支付失败或已取消，请重试', 'error');
                    }
                } else if (paymentAction === 'notify') {
                    // 异步通知回调 - 通常由服务端处理，这里仅记录日志
                    console.log('收到异步通知回调');
                }
            } catch (e) {
                console.error('解析订单信息失败:', e);
                showNotification('处理支付结果时出错', 'error');
            }
        }
    }
}

// 页面加载完成后执行初始化
function fullInit() {
    console.log('开始初始化支付系统...');
    
    // 获取客户端IP
    getClientIP();
    console.log('客户端IP:', returnCitySN.cip);
    
    // 执行基础初始化
    init();
    
    // 执行高级初始化
    advancedInit();
    
    // 检查用户登录状态
    initUserStatus();
    
    // 处理支付回调
    handlePaymentCallback();
    
    // 重新初始化按钮事件，确保所有按钮都能正常工作
    setTimeout(() => {
        // 重新绑定按钮事件
        const loginBtn = document.getElementById('loginBtn');
        const registerBtn = document.getElementById('registerBtn');
        const rechargeBtn = document.getElementById('rechargeBtn');
        const withdrawBtn = document.getElementById('withdrawBtn');
        
        // 检查按钮是否存在
        if (!loginBtn || !registerBtn || !rechargeBtn || !withdrawBtn) {
            console.warn('部分按钮未找到，跳过重新绑定事件');
            return;
        }
        
        const loginModal = document.getElementById('loginModal');
        const registerModal = document.getElementById('registerModal');
        const rechargeModal = document.getElementById('rechargeModal');
        const withdrawModal = document.getElementById('withdrawModal');
        
        // 移除可能存在的重复事件监听器
        const cloneLoginBtn = loginBtn.cloneNode(true);
        loginBtn.parentNode.replaceChild(cloneLoginBtn, loginBtn);
        
        const cloneRegisterBtn = registerBtn.cloneNode(true);
        registerBtn.parentNode.replaceChild(cloneRegisterBtn, registerBtn);
        
        const cloneRechargeBtn = rechargeBtn.cloneNode(true);
        rechargeBtn.parentNode.replaceChild(cloneRechargeBtn, rechargeBtn);
        
        const cloneWithdrawBtn = withdrawBtn.cloneNode(true);
        withdrawBtn.parentNode.replaceChild(cloneWithdrawBtn, withdrawBtn);
        
        // 重新绑定事件
        cloneLoginBtn.addEventListener('click', () => {
            console.log('登录按钮点击');
            openModal(loginModal);
        });
        
        cloneRegisterBtn.addEventListener('click', () => {
            console.log('注册按钮点击');
            openModal(registerModal);
        });
        
        cloneRechargeBtn.addEventListener('click', () => {
            console.log('充值按钮点击');
            const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
            if (!isLoggedIn) {
                showNotification('请先登录后再充值！');
                openModal(loginModal);
            } else {
                updateBalanceDisplay();
                openModal(rechargeModal);
            }
        });
        
        cloneWithdrawBtn.addEventListener('click', () => {
            console.log('提现按钮点击');
            const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
            if (!isLoggedIn) {
                showNotification('请先登录后再提现！');
                openModal(loginModal);
            } else {
                updateWithdrawBalanceDisplay();
                openModal(withdrawModal);
            }
        });
        
        console.log('所有按钮重新初始化成功');
    }, 100);
}

// 启动初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', fullInit);
} else {
    fullInit();
}