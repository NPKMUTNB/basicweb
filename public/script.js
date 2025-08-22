document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registrationForm');
    const submitBtn = document.getElementById('submitBtn');
    const submitText = document.getElementById('submitText');
    const loadingText = document.getElementById('loadingText');
    const messageContainer = document.getElementById('messageContainer');
    const viewRegistrationsBtn = document.getElementById('viewRegistrationsBtn');
    const registrationsList = document.getElementById('registrationsList');

    // Form submission handler
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Clear previous errors and messages
        clearErrors();
        clearMessage();
        
        // Get form data
        const formData = new FormData(form);
        const data = {
            name: formData.get('name').trim(),
            email: formData.get('email').trim(),
            country: formData.get('country')
        };
        
        // Validate form data
        if (!validateForm(data)) {
            return;
        }
        
        // Show loading state
        setLoadingState(true);
        
        try {
            const response = await fetch('/api/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });
            
            const result = await response.json();
            
            if (result.success) {
                showMessage(result.message, 'success');
                form.reset();
                // Optionally refresh the registrations list
                if (registrationsList.innerHTML.trim() !== '') {
                    loadRegistrations();
                }
            } else {
                showMessage(result.message, 'error');
            }
            
        } catch (error) {
            console.error('Registration error:', error);
            showMessage('เกิดข้อผิดพลาดในการเชื่อมต่อ (Connection error)', 'error');
        } finally {
            setLoadingState(false);
        }
    });
    
    // View registrations button handler
    viewRegistrationsBtn.addEventListener('click', function() {
        loadRegistrations();
    });
    
    // Form validation
    function validateForm(data) {
        let isValid = true;
        
        // Validate name
        if (!data.name || data.name.length < 2) {
            showError('nameError', 'กรุณากรอกชื่อที่มีความยาวอย่างน้อย 2 ตัวอักษร');
            isValid = false;
        }
        
        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!data.email || !emailRegex.test(data.email)) {
            showError('emailError', 'กรุณากรอกอีเมลที่ถูกต้อง');
            isValid = false;
        }
        
        // Validate country
        if (!data.country) {
            showError('countryError', 'กรุณาเลือกประเทศ');
            isValid = false;
        }
        
        return isValid;
    }
    
    // Show error message
    function showError(elementId, message) {
        const errorElement = document.getElementById(elementId);
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
    
    // Clear all error messages
    function clearErrors() {
        const errorElements = document.querySelectorAll('.error-message');
        errorElements.forEach(element => {
            element.classList.remove('show');
            element.textContent = '';
        });
    }
    
    // Show success/error message
    function showMessage(message, type) {
        messageContainer.textContent = message;
        messageContainer.className = `message-container ${type}`;
        
        // Auto hide after 5 seconds
        setTimeout(() => {
            clearMessage();
        }, 5000);
    }
    
    // Clear message
    function clearMessage() {
        messageContainer.style.display = 'none';
        messageContainer.className = 'message-container';
    }
    
    // Set loading state
    function setLoadingState(loading) {
        if (loading) {
            submitBtn.disabled = true;
            submitBtn.classList.add('loading');
            submitText.style.display = 'none';
            loadingText.style.display = 'inline';
        } else {
            submitBtn.disabled = false;
            submitBtn.classList.remove('loading');
            submitText.style.display = 'inline';
            loadingText.style.display = 'none';
        }
    }
    
    // Load and display registrations
    async function loadRegistrations() {
        try {
            viewRegistrationsBtn.disabled = true;
            viewRegistrationsBtn.textContent = 'กำลังโหลด...';
            
            const response = await fetch('/api/registrations');
            const result = await response.json();
            
            if (result.success) {
                displayRegistrations(result.data);
            } else {
                registrationsList.innerHTML = '<p>ไม่สามารถโหลดข้อมูลได้</p>';
            }
            
        } catch (error) {
            console.error('Error loading registrations:', error);
            registrationsList.innerHTML = '<p>เกิดข้อผิดพลาดในการโหลดข้อมูล</p>';
        } finally {
            viewRegistrationsBtn.disabled = false;
            viewRegistrationsBtn.textContent = 'ดูข้อมูลทั้งหมด';
        }
    }
    
    // Display registrations
    function displayRegistrations(registrations) {
        if (registrations.length === 0) {
            registrationsList.innerHTML = '<p>ยังไม่มีข้อมูลการลงทะเบียน</p>';
            return;
        }
        
        const html = registrations.map(reg => {
            const date = new Date(reg.created_at).toLocaleString('th-TH');
            const countryName = getCountryName(reg.country);
            
            return `
                <div class="registration-item">
                    <div><strong>ชื่อ:</strong> ${escapeHtml(reg.name)}</div>
                    <div><strong>อีเมล:</strong> ${escapeHtml(reg.email)}</div>
                    <div><strong>ประเทศ:</strong> ${countryName}</div>
                    <div class="date">ลงทะเบียนเมื่อ: ${date}</div>
                </div>
            `;
        }).join('');
        
        registrationsList.innerHTML = html;
    }
    
    // Get country name from code
    function getCountryName(code) {
        const countries = {
            'TH': 'ไทย (Thailand)',
            'US': 'สหรัฐอเมริกา (United States)',
            'GB': 'สหราชอาณาจักร (United Kingdom)',
            'JP': 'ญี่ปุ่น (Japan)',
            'KR': 'เกาหลีใต้ (South Korea)',
            'CN': 'จีน (China)',
            'SG': 'สิงคโปร์ (Singapore)',
            'MY': 'มาเลเซีย (Malaysia)',
            'VN': 'เวียดนาม (Vietnam)',
            'PH': 'ฟิลิปปินส์ (Philippines)',
            'ID': 'อินโดนีเซีย (Indonesia)',
            'IN': 'อินเดีย (India)',
            'AU': 'ออสเตรเลีย (Australia)',
            'CA': 'แคนาดา (Canada)',
            'DE': 'เยอรมนี (Germany)',
            'FR': 'ฝรั่งเศส (France)',
            'IT': 'อิตาลี (Italy)',
            'ES': 'สเปน (Spain)',
            'NL': 'เนเธอร์แลนด์ (Netherlands)',
            'OTHER': 'อื่นๆ (Other)'
        };
        
        return countries[code] || code;
    }
    
    // Escape HTML to prevent XSS
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    // Real-time validation
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const countrySelect = document.getElementById('country');
    
    nameInput.addEventListener('blur', function() {
        if (this.value.trim() && this.value.trim().length < 2) {
            showError('nameError', 'ชื่อต้องมีความยาวอย่างน้อย 2 ตัวอักษร');
        } else {
            document.getElementById('nameError').classList.remove('show');
        }
    });
    
    emailInput.addEventListener('blur', function() {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (this.value.trim() && !emailRegex.test(this.value.trim())) {
            showError('emailError', 'รูปแบบอีเมลไม่ถูกต้อง');
        } else {
            document.getElementById('emailError').classList.remove('show');
        }
    });
    
    countrySelect.addEventListener('change', function() {
        if (this.value) {
            document.getElementById('countryError').classList.remove('show');
        }
    });
});