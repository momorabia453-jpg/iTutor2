function login() {
  const emailInput = document.getElementById("email").value.trim();
  const passwordInput = document.getElementById("password").value.trim();
  const selectedType = document.getElementById("user_type").value;

  if (!emailInput || !passwordInput || !selectedType) {
    alert("אנא מלא/י את כל השדות כולל סוג המשתמש");
    return;
  }

  firebase.auth().signInWithEmailAndPassword(emailInput, passwordInput)
    .then((userCredential) => {
      // تم تسجيل الدخول بنجاح
      const user = userCredential.user;

      // 🔒 تخزين نوع المستخدم
      localStorage.setItem("loggedInUser", JSON.stringify({
        email: user.email,
        userType: selectedType
      }));

      // ➡️ توجيه حسب نوع المستخدم
      if (selectedType === "student") {
        window.location.href = "student.html";
      } else if (selectedType === "teacher") {
        window.location.href = "teacher.html";
      } else if (selectedType === "admin") {
        window.location.href = "admin.html";
      }
    })
    .catch((error) => {
      alert("אימייל או סיסמה לא נכונים");
      console.error("Login error:", error.message);
    });
}
