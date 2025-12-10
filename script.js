// JavaScript source code
// === 設定（FormspreeのURLに差し替え） =====================
// 実際にFormspreeでフォームを作成したら、その endpoint URL をここに入れる
const FORM_ENDPOINT = "https://formspree.io/f/your_form_id"; 

// ===========================================================
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const messageEl = document.getElementById("form-message");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    messageEl.textContent = "送信中です…";
    messageEl.style.color = "#e5e7eb";

    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        messageEl.textContent = "ありがとうございます。正常に送信されました。";
        messageEl.style.color = "#22c55e";
        form.reset();
      } else {
        messageEl.textContent = "送信に失敗しました。お手数ですが再度お試しください。";
        messageEl.style.color = "#f97316";
      }
    } catch (err) {
      messageEl.textContent = "通信エラーが発生しました。時間をおいて再度お試しください。";
      messageEl.style.color = "#f97316";
    }
  });
});
