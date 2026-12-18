
// World Link - Main JavaScript

let selectedPurpose = "";
let selectedAmount = 0;

// 寄付先を選択
const donateButtons = document.querySelectorAll(".donate-button");

donateButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedPurpose = button.dataset.purpose;

    document.getElementById("selectedPurpose").textContent =
      "選択中の支援先：" + selectedPurpose;

    document.getElementById("donate").scrollIntoView({
      behavior: "smooth"
    });
  });
});

// 金額を選択
const amountButtons = document.querySelectorAll(".amount-button");

amountButtons.forEach((button) => {
  button.addEventListener("click", () => {
    amountButtons.forEach((item) => {
      item.classList.remove("selected");
    });

    button.classList.add("selected");

    selectedAmount = Number(button.dataset.amount);

    document.getElementById("selectedAmount").textContent =
      selectedAmount.toLocaleString("ja-JP") + "円";
  });
});

// 支援内容を確認
document.getElementById("donateConfirm").addEventListener("click", () => {
  if (!selectedPurpose) {
    alert("支援先を選択してください。");
    return;
  }

  if (!selectedAmount) {
    alert("金額を選択してください。");
    return;
  }

  alert(
    "【確認用】\n支援先：" + selectedPurpose +
    "\n金額：" + selectedAmount.toLocaleString("ja-JP") +
    "円\n\nこれは試作品です。実際の決済は行われません。"
  );
});
