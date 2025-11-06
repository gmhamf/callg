document.addEventListener('DOMContentLoaded', function() {
  const loginForm = document.getElementById('loginForm');
  const msgElement = document.getElementById('msg');
  
  loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    
    const studentNo = document.getElementById('studentNo').value;
    const name = document.getElementById('name').value;
    const department = document.getElementById('department').value;
    const stage = document.getElementById('stage').value;
    const email = document.getElementById('email').value;
    const gender = document.getElementById('gender').value;
    const age = document.getElementById('age').value;
    const phone = document.getElementById('phone').value;
    
    // التحقق من صحة البيانات
    if (!studentNo || !name || !department || !stage || !email || !gender || !age || !phone) {
      msgElement.textContent = 'يرجى ملء جميع الحقول المطلوبة';
      return;
    }
    
 
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      msgElement.textContent = 'يرجى إدخال بريد إلكتروني صحيح';
      return;
    }
    
    // التحقق من صحة العمر
    if (age < 15 || age > 100) {
      msgElement.textContent = 'يرجى إدخال عمر صحيح (بين 15 و 100)';
      return;
    }
    
    // إذا كانت جميع البيانات صحيحة
    msgElement.textContent = 'جاري تسجيل الدخول...';
    msgElement.style.color = '#9eff9e';
    
  
    setTimeout(() => {
      msgElement.textContent = 'تم تسجيل الدخول بنجاح!';
      
 
      setTimeout(() => {
        loginForm.reset();
        msgElement.textContent = '';
      }, 2000);
    }, 1000);
  });
});