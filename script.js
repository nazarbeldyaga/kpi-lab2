document.getElementById('loginBtn').addEventListener('click', function() {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    
    if (!username && !password) {
        alert('Введіть user name');
    } else if (!username) {
        alert('Введіть user name');
    } else if (!password) {
        alert('Введіть пароль');
    } else if (username === 'TestAdmin' && password === 'Password1@') {
        alert('Ви ввійшли як адміністратор');
    } else {
        alert('Ви ввійшли');
    }
});

document.getElementById('cancelBtn').addEventListener('click', function() {
    alert('Ви вийшли');
});

// US4 - Create Account functionality
document.getElementById('signUpBtn').addEventListener('click', function() {
    const username = document.getElementById('createUsername').value.trim();
    const password = document.getElementById('createPassword').value.trim();
    const confirmPassword = document.getElementById('confirmPassword').value.trim();
    
    // Validate username
    if (!username) {
        alert('Введіть User Name');
        return;
    }
    
    if (username.length < 12 || username.length > 20) {
        alert('User Name повинен містити від 12 до 20 символів');
        return;
    }
    
    if (!/^[a-zA-Z]/.test(username)) {
        alert('Перший символ User Name повинен бути літерою');
        return;
    }
    
    if (!/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(username)) {
        alert('User Name може містити тільки літери, цифри, підкреслення та дефіс');
        return;
    }
    
    // Validate password
    if (!password) {
        alert('Введіть пароль');
        return;
    }
    
    if (password.length < 12 || password.length > 20) {
        alert('Пароль повинен містити від 12 до 20 символів');
        return;
    }
    
    if (!/(?=.*[0-9])/.test(password)) {
        alert('Пароль повинен містити принаймні одну цифру');
        return;
    }
    
    if (!/(?=.*[a-z])/.test(password)) {
        alert('Пароль повинен містити принаймні одну малу літеру');
        return;
    }
    
    if (!/(?=.*[A-Z])/.test(password)) {
        alert('Пароль повинен містити принаймні одну велику літеру');
        return;
    }
    
    if (!/[!@#$%^&+=]/.test(password)) {
        alert('Пароль повинен містити принаймні один спеціальний символ (!@#$%^&+=)');
        return;
    }
    
    if (!/^[a-zA-Z0-9!@#$%^&+=]*$/.test(password)) {
        alert('Пароль може містити тільки літери, цифри та спеціальні символи (!@#$%^&+=)');
        return;
    }
    
    // Validate confirm password
    if (!confirmPassword) {
        alert('Підтвердіть пароль');
        return;
    }
    
    if (password !== confirmPassword) {
        alert('Паролі не співпадають');
        return;
    }
    
    alert('Акаунт успішно створено!');
});

document.getElementById('cancelCreateBtn').addEventListener('click', function() {
    alert('Створення акаунта скасовано');
});

// US7 - Export Reports functionality
document.getElementById('exportBtn').addEventListener('click', function() {
    const reportCount = document.getElementById('reportCount').value;
    const now = new Date();
    
    // Format date and time as dd.MM.yyyy_HH.mm.ss
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    const fileName = `ReportsInfo_${day}.${month}.${year}_${hours}.${minutes}.${seconds}.pdf`;
    
    if (reportCount === '0') {
        alert('There are no reports for exporting');
    } else if (reportCount === '1') {
        // Create and download empty PDF file
        createAndDownloadPDF(fileName);
        alert(`Report has been exported successfully\nDirectory path: C:\\Reports_Export\\${fileName}`);
    } else if (reportCount === 'multiple') {
        // Create and download empty PDF file
        createAndDownloadPDF(fileName);
        alert(`Reports have been exported successfully\nDirectory path: C:\\Reports_Export\\${fileName}`);
    }
});

document.getElementById('cancelExportBtn').addEventListener('click', function() {
    alert('Експорт звітів скасовано');
});

// Function to create and download empty PDF
function createAndDownloadPDF(fileName) {
    // Create a simple PDF content (minimal PDF structure)
    const pdfContent = `%PDF-1.4
1 0 obj
<<
/Type /Catalog
/Pages 2 0 R
>>
endobj

2 0 obj
<<
/Type /Pages
/Kids [3 0 R]
/Count 1
>>
endobj

3 0 obj
<<
/Type /Page
/Parent 2 0 R
/MediaBox [0 0 612 792]
/Contents 4 0 R
>>
endobj

4 0 obj
<<
/Length 44
>>
stream
BT
/F1 12 Tf
100 700 Td
(Empty Report) Tj
ET
endstream
endobj

xref
0 5
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000206 00000 n 
trailer
<<
/Size 5
/Root 1 0 R
>>
startxref
300
%%EOF`;

    // Create blob and download
    const blob = new Blob([pdfContent], { type: 'application/pdf' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}