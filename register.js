// تأكد من تحميل Firebase
const auth = firebase.auth();

document.querySelector('.register-btn').addEventListener('click', () => {
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();
  const confirmPassword = document.getElementById('confirm-password').value.trim();

  if (password !== confirmPassword) {
    alert('הסיסמאות לא תואמות!');
    return;
  }

  auth.createUserWithEmailAndPassword(email, password)
    .then((userCredential) => {
      const user = userCredential.user;

      const messageBox = document.getElementById('message');
      if (messageBox) {
        messageBox.innerText = 'נרשמת בהצלחה! 🎉';
        messageBox.style.display = 'block';
        messageBox.style.backgroundColor = '#d4edda';
        messageBox.style.color = '#155724';
        messageBox.style.padding = '10px';
        messageBox.style.borderRadius = '5px';
        messageBox.style.marginBottom = '15px';
        messageBox.style.fontWeight = 'bold';
        messageBox.style.textAlign = 'center';
      } else {
        alert('נרשמת בהצלחה! 🎉');
      }

      // ⏳ بعد 2 ثانية ينتقل لصفحة تسجيل الدخول
      setTimeout(() => {
        window.location.href = 'login.html';
      }, 2000);
    })
    .catch((error) => {
      alert(`שגיאה: ${error.message}`);
    });
});
