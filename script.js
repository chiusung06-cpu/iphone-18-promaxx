
/* IPHONE 18 PRO MAX SIMULATOR AI */
/* CORE SYSTEM - VERSION 1.0 */

const appList = [
  ["Ảnh", "🖼️"],
  ["Camera", "📷"],
  ["Lịch", "📅"],
  ["Đồng hồ", "⏰"],
  ["Ghi chú", "📝"],
  ["Máy tính", "🧮"],
  ["Thời tiết", "🌤️"],
  ["Tệp", "📁"],
  ["App Store", "🛍️"],
  ["Bản đồ", "🗺️"],
  ["Sức khỏe", "❤️"],
  ["Cài đặt", "⚙️"]
];

function initIPhone() {
  const apps = document.getElementById("apps");
  if (!apps) return;

  apps.innerHTML = "";

  appList.forEach(([name, emoji]) => {
    const item = document.createElement("div");
    item.className = "app";

    const icon = document.createElement("div");
    icon.className = "icon";
    icon.textContent = emoji;

    const label = document.createElement("span");
    label.textContent = name;

    item.append(icon, label);
    item.addEventListener("click", () => openApp(name));
    apps.appendChild(item);
  });
}

// CLOCK SYSTEM
function updateClock() {
  const now = new Date();

  const time = now.toLocaleTimeString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit"
  });

  const clock = document.getElementById("clock");
  const bigtime = document.getElementById("bigtime");
  const date = document.getElementById("date");

  if (clock) clock.textContent = time;
  if (bigtime) bigtime.textContent = time;

  if (date) {
    date.textContent = now.toLocaleDateString("vi-VN", {
      weekday: "long",
      day: "numeric",
      month: "long"
    });
  }
}

// LOCK SCREEN
function unlock() {
  document.getElementById("lock").style.display = "none";
  document.getElementById("home").style.display = "block";
}

// HOME SCREEN
function goHome() {
  document.getElementById("window").style.display = "none";
  document.getElementById("home").style.display = "block";
}

// APPLICATION SYSTEM
function openApp(name) {
  const windowApp = document.getElementById("window");
  const title = document.getElementById("appname");
  const content = document.getElementById("content");

  windowApp.style.display = "block";
  title.textContent = name;
  content.innerHTML = "";

  if (name === "Ghi chú") {
    showNotes(content);
  } else if (name === "Máy tính") {
    showCalculator(content);
  } else if (name === "Đồng hồ") {
    content.innerHTML = `
      <h2 id="appClock"></h2>
      <p>Đồng hồ mô phỏng</p>
    `;
    document.getElementById("appClock").textContent =
      new Date().toLocaleTimeString("vi-VN");
  } else if (name === "Cài đặt") {
    showSettings(content);
  } else if (name === "Camera") {
    showCamera(content);
  } else if (name === "Ảnh") {
    showPhotos(content);
  } else {
    content.innerHTML = `
      <p>Chào mừng bạn đến với ${name}.</p>
      <p>Ứng dụng thuộc hệ thống iPhone Simulator AI.</p>
    `;
  }
}

// NOTES APP
function showNotes(content) {
  const notes = JSON.parse(localStorage.getItem("iphoneNotes") || "[]");

  content.innerHTML = `
    <h2>Ghi chú của tôi</h2>
    <textarea id="noteInput"
      placeholder="Viết ghi chú tại đây..."
      style="width:100%;height:130px;padding:12px;
      border-radius:12px;font-size:16px"></textarea>
    <button id="saveNote">Lưu ghi chú</button>
    <div id="noteList"></div>
  `;

  function renderNotes() {
    const list = document.getElementById("noteList");
    list.innerHTML = "";

    const saved = JSON.parse(localStorage.getItem("iphoneNotes") || "[]");

    saved.forEach((note, index) => {
      const item = document.createElement("div");
      item.style.cssText =
        "padding:12px;margin-top:10px;background:#ddd;border-radius:12px";

      const text = document.createElement("p");
      text.textContent = note;

      const remove = document.createElement("button");
      remove.textContent = "Xóa";
      remove.addEventListener("click", () => {
        const updated = JSON.parse(
          localStorage.getItem("iphoneNotes") || "[]"
        );
        updated.splice(index, 1);
        localStorage.setItem("iphoneNotes", JSON.stringify(updated));
        renderNotes();
      });

      item.append(text, remove);
      list.appendChild(item);
    });
  }

  document.getElementById("saveNote").onclick = () => {
    const input = document.getElementById("noteInput");
    if (!input.value.trim()) return;

    const saved = JSON.parse(
      localStorage.getItem("iphoneNotes") || "[]"
    );

    saved.unshift(input.value.trim());
    localStorage.setItem("iphoneNotes", JSON.stringify(saved));
    input.value = "";
    renderNotes();
  };

  renderNotes();
}

// CALCULATOR APP
function showCalculator(content) {
  content.innerHTML = `
    <h2>Máy tính</h2>
    <input id="calcDisplay" readonly
      style="width:100%;height:65px;font-size:30px;
      text-align:right;padding:10px;border:0;
      border-radius:12px;background:#ddd">

    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:15px">
      ${["7","8","9","÷","4","5","6","×","1","2","3","-","C","0","=","+"].map(
        key => `<button class="calcKey" data-key="${key}"
        style="height:55px;font-size:22px;border:0;border-radius:12px">${key}</button>`
      ).join("")}
    </div>
  `;

  let expression = "";
  const display = document.getElementById("calcDisplay");

  content.querySelectorAll(".calcKey").forEach(button => {
    button.onclick = () => {
      const key = button.dataset.key;

      if (key === "C") {
        expression = "";
      } else if (key === "=") {
        try {
          if (!/^[0-9+\-*/.() ]+$/.test(expression)) {
            throw new Error("Invalid");
          }
          const result = Function('"use strict";return (' + expression + ')')();
          if (!Number.isFinite(result)) throw new Error("Invalid");
          expression = String(result);
        } catch {
          expression = "";
          display.value = "Lỗi";
          return;
        }
      } else {
        expression += ({
          "×": "*",
          "÷": "/"
        })[key] || key;
      }

      display.value = expression.replaceAll("*", "×").replaceAll("/", "÷");
    };
  });
}

// SETTINGS APP
function showSettings(content) {
  content.innerHTML = `
    <h2>Cài đặt</h2>
    <p>Hệ thống iPhone Simulator AI</p>
    <hr>
    <p>📱 Thiết bị: iPhone 18 Pro Max Simulator</p>
    <p>⚙️ Phiên bản: 1.0</p>
    <button id="darkMode">Đổi giao diện</button>
    <button id="lockPhone">Khóa màn hình</button>
  `;

  document.getElementById("darkMode").onclick = () => {
    document.body.classList.toggle("light-mode");
  };

  document.getElementById("lockPhone").onclick = () => {
    goHome();
    document.getElementById("home").style.display = "none";
    document.getElementById("lock").style.display = "block";
  };
}

// CAMERA APP
async function showCamera(content) {
  content.innerHTML = `
    <h2>Camera</h2>
    <video id="cameraView" autoplay playsinline
      style="width:100%;border-radius:15px;background:#222"></video>
    <button id="startCamera">Mở camera</button>
    <p id="cameraStatus">Camera cần quyền truy cập.</p>
  `;

  document.getElementById("startCamera").onclick = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" }
      });

      document.getElementById("cameraView").srcObject = stream;
      document.getElementById("cameraStatus").textContent = "Camera đang hoạt động.";
    } catch {
      document.getElementById("cameraStatus").textContent =
        "Không thể mở camera. Hãy kiểm tra quyền truy cập và HTTPS.";
    }
  };
}

// PHOTOS APP
function showPhotos(content) {
  content.innerHTML = `
    <h2>Thư viện ảnh</h2>
    <input type="file" id="photoUpload" accept="image/*" multiple>
    <div id="photoGallery"
      style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-top:15px">
    </div>
  `;

  document.getElementById("photoUpload").onchange = event => {
    const gallery = document.getElementById("photoGallery");

    [...event.target.files].forEach(file => {
      const img = document.createElement("img");
      img.src = URL.createObjectURL(file);
      img.style.width = "100%";
      img.style.borderRadius = "12px";
      gallery.appendChild(img);
    });
  };
}

// START SYSTEM
document.addEventListener("DOMContentLoaded", () => {
  initIPhone();
  updateClock();
  setInterval(updateClock, 1000);
});
