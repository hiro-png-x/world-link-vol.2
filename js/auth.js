
// World Link - Authentication

const authArea = document.getElementById("authArea");
const userArea = document.getElementById("userArea");
const authMessage = document.getElementById("authMessage");

// 入力欄
const emailInput = document.getElementById("authEmail");
const passwordInput = document.getElementById("authPassword");

// 新規登録
document.getElementById("signupButton").addEventListener("click", async () => {
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (!email || !password) {
    authMessage.textContent = "メールアドレスとパスワードを入力してください。";
    return;
  }

  const { data, error } = await supabaseClient.auth.signUp({
    email,
    password
  });

  if (error) {
    authMessage.textContent = error.message;
    return;
  }

  authMessage.textContent =
    "登録を受け付けました。確認メールが届いた場合は確認してください。";
});

// ログイン
document.getElementById("loginButton").addEventListener("click", async () => {
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (!email || !password) {
    authMessage.textContent = "入力内容を確認してください。";
    return;
  }

  const { data, error } = await supabaseClient.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    authMessage.textContent = error.message;
    return;
  }

  authMessage.textContent = "ログインしました。";
  updateUser(data.user);
});

// ログアウト
document.getElementById("logoutButton").addEventListener("click", async () => {
  const { error } = await supabaseClient.auth.signOut();

  if (error) {
    authMessage.textContent = error.message;
    return;
  }

  updateUser(null);
});

// ログイン状態の表示
function updateUser(user) {
  if (user) {
    authArea.hidden = true;
    userArea.hidden = false;
    document.getElementById("userEmail").textContent = user.email;
  } else {
    authArea.hidden = false;
    userArea.hidden = true;
  }
}

// ページを開いたときのログイン状態を確認
async function checkLogin() {
  const { data, error } = await supabaseClient.auth.getUser();

  if (!error) {
    updateUser(data.user);
  }
}

checkLogin();

// ログイン状態の変化を監視
supabaseClient.auth.onAuthStateChange((_event, session) => {
  updateUser(session?.user ?? null);
});

