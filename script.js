
/* IPHONE PREMIUM SIMULATOR AI
   VERSION 2.0
*/

const $ = id => document.getElementById(id);

const appList = [
  ["Điện thoại","📞"],
  ["Tin nhắn","💬"],
  ["Ảnh","🌄"],
  ["Camera","📷"],
  ["Lịch","📅"],
  ["Đồng hồ","⏰"],
  ["Ghi chú","📝"],
  ["Máy tính","🧮"],
  ["Thời tiết","🌤️"],
  ["Tệp","📁"],
  ["App Store","🛍️"],
  ["Bản đồ","🗺️"],
  ["Sức khỏe","❤️"],
  ["Cài đặt","⚙️"]
];

let cameraStream = null;
let currentApp = "";
let calcExpression = "";
let notes = JSON.parse(localStorage.getItem("premiumNotes") || "[]");

function toast(message) {
  const el = $("toast");
  el.textContent = message;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2200);
}

// CLOCK
function updateClock() {
  const now = new Date();
  const time = now.toLocaleTimeString("vi-VN", {
    hour: "2-digit", minute: "2-digit"
  });

  $("statusTime").textContent = time;
  $("lockTime").textContent = time;
  $("lockDate").textContent = now.toLocaleDateString("vi-VN", {
    weekday: "long", day: "numeric", month: "long"
  });
}

updateClock();
setInterval(updateClock, 1000);

// HOME SCREEN
function renderApps() {
  $("appGrid").innerHTML = "";

  appList.forEach(([name, emoji]) => {
    const item = document.createElement("div");
    item.className = "app-icon";

    const icon = document.createElement("div");
    icon.className = "app-symbol";
    icon.textContent = emoji;

    const label = document.createElement("span");
    label.textContent = name;

    item.append(icon, label);
    item.onclick = () => openApp(name);
    $("appGrid").appendChild(item);
  });
}

renderApps();

// UNLOCK
function unlock() {
  $("lock").classList.add("hidden");
  $("home").classList.remove("hidden");
  toast("Đã mở khóa");
}

$("unlockButton").onclick = unlock;

$("lockFlash").onclick = () => toast("Đèn pin mô phỏng");
$("lockCamera").onclick = () => {
  unlock();
  openApp("Camera");
};

// APP SYSTEM
function openApp(name) {
  currentApp = name;
  $("appTitle").textContent = name;
  $("appContent").innerHTML = "";
  $("appWindow").classList.remove("hidden");
  $("home").classList.add("hidden");
  $("controlCenter").classList.add("hidden");

  switch(name) {
    case "Ghi chú": showNotes(); break;
    case "Máy tính": showCalculator(); break;
    case "Cài đặt": showSettings(); break;
    case "Camera": showCamera(); break;
    case "Ảnh": showPhotos(); break;
    case "Safari": showSafari(); break;
    case "Đồng hồ": showClockApp(); break;
    case "Lịch": showCalendar(); break;
    case "Điện thoại": showPhone(); break;
    case "Tin nhắn": showMessages(); break;
    case "Thời tiết": showWeather(); break;
    case "Tệp": showFiles(); break;
    case "App Store": showStore(); break;
    case "Bản đồ": showMaps(); break;
    case "Sức khỏe": showHealth(); break;
    default: showBasicApp(name);
  }
}

function stopCamera() {
  if (cameraStream) {
    cameraStream.getTracks().forEach(track => track.stop());
    cameraStream = null;
  }
}

function goHome() {
  stopCamera();
  $("appWindow").classList.add("hidden");
  $("controlCenter").classList.add("hidden");
  $("home").classList.remove("hidden");
}

$("backButton").onclick = goHome;
$("homeIndicator").onclick = goHome;
$("bottomHome").onclick = () => {
  if (!$("lock").classList.contains("hidden")) return;
  goHome();
};

document.querySelectorAll(".dock button").forEach(button => {
  button.onclick = () => openApp(button.dataset.app);
});

// DYNAMIC ISLAND
$("island").onclick = () => {
  const island = $("island");
  island.classList.toggle("expanded");
  $("islandText").textContent =
    island.classList.contains("expanded")
    ? "iPhone Simulator • Đang hoạt động"
    : "";
};

// CONTROL CENTER
function toggleCC() {
  $("controlCenter").classList.toggle("hidden");
}

$("closeCC").onclick = toggleCC;

document.querySelectorAll(".cc-tile").forEach(button => {
  button.onclick = () => {
    button.classList.toggle("active");
    toast(button.querySelector("small").textContent +
      (button.classList.contains("active") ? " bật" : " tắt"));
  };
});

$("brightness").oninput = event => {
  $("phone").style.filter = `brightness(${event.target.value}%)`;
};

$("volume").oninput = event => {
  toast("Âm lượng mô phỏng: " + event.target.value + "%");
};

// SWIPE DOWN TO OPEN CONTROL CENTER
let touchStartY = 0;
document.addEventListener("touchstart", e => {
  touchStartY = e.touches[0].clientY;
}, {passive:true});

document.addEventListener("touchend", e => {
  const endY = e.changedTouches[0].clientY;
  if (touchStartY < 45 && endY - touchStartY > 100 &&
      $("appWindow").classList.contains("hidden") &&
      $("lock").classList.contains("hidden")) {
    $("controlCenter").classList.remove("hidden");
  }
}, {passive:true});

// NOTES
function showNotes() {
  const content = $("appContent");
  content.innerHTML = `
    <h2>Ghi chú</h2>
    <textarea id="noteInput" placeholder="Bạn đang nghĩ gì?"></textarea>
    <button class="action-button" id="saveNote">Lưu ghi chú</button>
    <div id="notesList"></div>
  `;

  function renderNotes() {
    const list = $("notesList");
    list.innerHTML = "";

    notes.forEach((note, index) => {
      const card = document.createElement("div");
      card.className = "note-card";

      const text = document.createElement("p");
      text.textContent = note;

      const remove = document.createElement("button");
      remove.textContent = "Xóa ghi chú";
      remove.onclick = () => {
        notes.splice(index, 1);
        localStorage.setItem("premiumNotes", JSON.stringify(notes));
        renderNotes();
      };

      card.append(text, remove);
      list.appendChild(card);
    });
  }

  $("saveNote").onclick = () => {
    const value = $("noteInput").value.trim();
    if (!value) return toast("Hãy nhập nội dung");
    notes.unshift(value);
    localStorage.setItem("premiumNotes", JSON.stringify(notes));
    $("noteInput").value = "";
    renderNotes();
    toast("Đã lưu ghi chú");
  };

  renderNotes();
}

// CALCULATOR
function calculate(expression) {
  const tokens = expression.match(/\d+(?:\.\d+)?|[()+\-*/]/g);
  if (!tokens || tokens.join("") !== expression.replace(/\s/g,"")) {
    throw Error("Biểu thức không hợp lệ");
  }

  let i = 0;

  function factor() {
    if (tokens[i] === "-") {
      i++;
      return -factor();
    }
    if (tokens[i] === "(") {
      i++;
      const value = sum();
      if (tokens[i++] !== ")") throw Error();
      return value;
    }
    const value = Number(tokens[i++]);
    if (!Number.isFinite(value)) throw Error();
    return value;
  }

  function product() {
    let value = factor();
    while (tokens[i] === "*" || tokens[i] === "/") {
      const op = tokens[i++];
      const next = factor();
      value = op === "*" ? value * next : value / next;
    }
    return value;
  }

  function sum() {
    let value = product();
    while (tokens[i] === "+" || tokens[i] === "-") {
      const op = tokens[i++];
      const next = product();
      value = op === "+" ? value + next : value - next;
    }
    return value;
  }

  const result = sum();
  if (i !== tokens.length || !Number.isFinite(result)) throw Error();
  return result;
}

function showCalculator() {
  $("appContent").innerHTML = `
    <h2>Máy tính</h2>
    <input class="calc-display" id="calcDisplay" readonly value="0">
    <div class="calc-grid">
      ${["7","8","9","÷","4","5","6","×","1","2","3","-","C","0","=","+"]
        .map(k => `<button data-key="${k}" class="${"+-×÷=".includes(k)?"operator":""}">${k}</button>`).join("")}
    </div>
  `;

  calcExpression = "";

  document.querySelectorAll(".calc-grid button").forEach(button => {
    button.onclick = () => {
      const key = button.dataset.key;
      const display = $("calcDisplay");

      if (key === "C") {
        calcExpression = "";
      } else if (key === "=") {
        try {
          const expression = calcExpression.replaceAll("×","*").replaceAll("÷","/");
          calcExpression = String(calculate(expression));
        } catch {
          display.value = "Lỗi";
          calcExpression = "";
          return;
        }
      } else {
        if (calcExpression.length > 35) return;
        calcExpression += key;
      }

      display.value = calcExpression || "0";
    };
  });
}

// SETTINGS
function showSettings() {
  $("appContent").innerHTML = `
    <h2>Cài đặt</h2>
    <div class="note-card">
      <h3>📱 iPhone 18 Pro Max</h3>
      <p>Phiên bản mô phỏng 2.0</p>
      <p>Giao diện Premium iOS</p>
    </div>
    <div class="note-card">
      <h3>Giao diện</h3>
      <button class="action-button" id="lightMode">Đổi sáng / tối</button>
    </div>
    <div class="note-card">
      <h3>Hình nền</h3>
      <button class="action-button" id="wallpaper1">Xanh Titanium</button>
      <button class="action-button" id="wallpaper2">Đêm vũ trụ</button>
      <button class="action-button" id="wallpaper3">Bình minh</button>
    </div>
    <div class="note-card">
      <h3>Thông tin</h3>
      <p>Đây là website mô phỏng điện thoại, không phải hệ điều hành iOS chính thức.</p>
    </div>
  `;

  $("lightMode").onclick = () => {
    document.body.classList.toggle("light-mode");
    toast("Đã đổi giao diện");
  };

  $("wallpaper1").onclick = () => setWallpaper(1);
  $("wallpaper2").onclick = () => setWallpaper(2);
  $("wallpaper3").onclick = () => setWallpaper(3);
}

function setWallpaper(type) {
  const backgrounds = {
    1: "radial-gradient(ellipse at 20% 22%,#8eb8e9,transparent 35%),linear-gradient(145deg,#a0b8d3,#253b60 50%,#080e1d)",
    2: "radial-gradient(ellipse at 80% 20%,#694e9e,transparent 40%),linear-gradient(145deg,#251c48,#080b20)",
    3: "radial-gradient(ellipse at 50% 15%,#ffc58b,transparent 40%),linear-gradient(145deg,#d87980,#4b4879,#10172e)"
  };
  $("phone").querySelector(".wallpaper").style.background = backgrounds[type];
  localStorage.setItem("premiumWallpaper", type);
  toast("Đã đổi hình nền");
}

const savedWallpaper = localStorage.getItem("premiumWallpaper");
if (savedWallpaper) setWallpaper(Number(savedWallpaper));

// CAMERA
async function showCamera() {
  $("appContent").innerHTML = `
    <h2>Camera</h2>
    <video id="cameraView" autoplay playsinline
      style="width:100%;border-radius:20px;background:#111"></video>
    <button class="action-button" id="startCamera">Mở camera</button>
    <button class="action-button" id="takePhoto">Chụp ảnh</button>
    <p id="cameraStatus">Cần cho phép truy cập camera.</p>
    <canvas id="photoCanvas" hidden></canvas>
  `;

  $("startCamera").onclick = async () => {
    try {
      stopCamera();
      cameraStream = await navigator.mediaDevices.getUserMedia({
        video: {facingMode:"environment"},
        audio:false
      });
      $("cameraView").srcObject = cameraStream;
      $("cameraStatus").textContent = "Camera đang hoạt động";
    } catch {
      $("cameraStatus").textContent =
        "Không thể mở camera. Hãy cấp quyền và sử dụng HTTPS.";
    }
  };

  $("takePhoto").onclick = () => {
    const video = $("cameraView");
    if (!video.videoWidth) return toast("Hãy mở camera trước");

    const canvas = $("photoCanvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d").drawImage(video,0,0);
    const link = document.createElement("a");
    link.download = "iphone-photo.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
    toast("Đã tạo ảnh chụp");
  };
}

// PHOTOS
function showPhotos() {
  $("appContent").innerHTML = `
    <h2>Thư viện ảnh</h2>
    <input type="file" id="photoUpload" accept="image/*" multiple>
    <div id="photoGallery" style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px"></div>
  `;

  $("photoUpload").onchange = event => {
    const gallery = $("photoGallery");
    [...event.target.files].forEach(file => {
      const img = document.createElement("img");
      img.src = URL.createObjectURL(file);
      img.style.width = "100%";
      img.style.borderRadius = "14px";
      gallery.appendChild(img);
    });
  };
}

// SAFARI
function showSafari() {
  $("appContent").innerHTML = `
    <h2>Safari</h2>
    <p>Trình duyệt web</p>
    <input id="webAddress" placeholder="Nhập địa chỉ website">
    <button class="action-button" id="goWeb">Truy cập</button>
    <p>Trang web sẽ mở trong một tab trình duyệt mới.</p>
  `;

  $("goWeb").onclick = () => {
    let address = $("webAddress").value.trim();
    if (!address) return toast("Nhập địa chỉ trước");

    if (!/^https?:\/\//i.test(address)) {
      address = "https://" + address;
    }

    try {
      const url = new URL(address);
      if (!["http:","https:"].includes(url.protocol)) throw Error();
      window.open(url.href, "_blank", "noopener");
    } catch {
      toast("Địa chỉ không hợp lệ");
    }
  };
}

// CLOCK APP
function showClockApp() {
  $("appContent").innerHTML = `
    <h2>Đồng hồ</h2>
    <div class="note-card">
      <h1 id="clockLarge">00:00:00</h1>
      <p>Giờ địa phương</p>
    </div>
    <div class="note-card">
      <h3>Bấm giờ</h3>
      <h2 id="stopwatch">00:00.0</h2>
      <button class="action-button" id="startWatch">Bắt đầu</button>
      <button class="action-button" id="resetWatch">Đặt lại</button>
    </div>
  `;

  let elapsed = 0, start = 0, timer = null;

  const refresh = () => {
    $("clockLarge").textContent = new Date().toLocaleTimeString("vi-VN");
  };
  refresh();
  const clockTimer = setInterval(refresh,1000);

  $("appContent").dataset.timer = clockTimer;

  $("startWatch").onclick = () => {
    if (timer) {
      clearInterval(timer);
      timer = null;
      elapsed += Date.now() - start;
      $("startWatch").textContent = "Tiếp tục";
    } else {
      start = Date.now();
      timer = setInterval(() => {
        const t = elapsed + Date.now() - start;
        $("stopwatch").textContent =
          `${String(Math.floor(t/60000)).padStart(2,"0")}:`+
          `${String(Math.floor(t/1000)%60).padStart(2,"0")}.`+
          `${Math.floor(t/100)%10}`;
      },100);
      $("startWatch").textContent = "Tạm dừng";
    }
  };

  $("resetWatch").onclick = () => {
    clearInterval(timer);
    timer = null;
    elapsed = 0;
    $("stopwatch").textContent = "00:00.0";
    $("startWatch").textContent = "Bắt đầu";
  };
}

// CALENDAR
function showCalendar() {
  $("appContent").innerHTML = `
    <h2>Lịch</h2>
    <div class="note-card">
      <h3>${new Date().toLocaleDateString("vi-VN",{month:"long",year:"numeric"})}</h3>
      <input type="date" id="eventDate">
      <input id="eventName" placeholder="Tên sự kiện">
      <button class="action-button" id="saveEvent">Lưu sự kiện</button>
    </div>
    <div id="events"></div>
  `;

  const render = () => {
    const events = JSON.parse(localStorage.getItem("premiumEvents") || "[]");
    $("events").innerHTML = "";
    events.forEach(event => {
      const card = document.createElement("div");
      card.className = "note-card";
      card.textContent = event.date + " • " + event.name;
      $("events").appendChild(card);
    });
  };

  $("saveEvent").onclick = () => {
    const name = $("eventName").value.trim();
    const date = $("eventDate").value;
    if (!name || !date) return toast("Nhập tên và ngày sự kiện");
    const events = JSON.parse(localStorage.getItem("premiumEvents") || "[]");
    events.push({name,date});
    localStorage.setItem("premiumEvents",JSON.stringify(events));
    render();
    toast("Đã lưu sự kiện");
  };
  render();
}

// PHONE
function showPhone() {
  $("appContent").innerHTML = `
    <h2>Điện thoại</h2>
    <div class="note-card">
      <input id="phoneNumber" type="tel" placeholder="Nhập số điện thoại">
      <button class="action-button" id="dial">Gọi</button>
      <p>Chức năng gọi điện chỉ mô phỏng.</p>
    </div>
  `;
  $("dial").onclick = () => {
    const number = $("phoneNumber").value.trim();
    toast(number ? "Mô phỏng cuộc gọi: " + number : "Nhập số điện thoại");
  };
}

// MESSAGES
function showMessages() {
  $("appContent").innerHTML = `
    <h2>Tin nhắn</h2>
    <div class="note-card">
      <p>Đây là hộp tin nhắn mô phỏng.</p>
      <input id="messageInput" placeholder="Nhập tin nhắn">
      <button class="action-button" id="sendMessage">Gửi</button>
      <div id="messageList"></div>
    </div>
  `;

  const render = () => {
    const messages = JSON.parse(localStorage.getItem("premiumMessages") || "[]");
    $("messageList").innerHTML = "";
    messages.forEach(message => {
      const p = document.createElement("p");
      p.textContent = "Bạn: " + message;
      $("messageList").appendChild(p);
    });
  };

  $("sendMessage").onclick = () => {
    const message = $("messageInput").value.trim();
    if (!message) return;
    const messages = JSON.parse(localStorage.getItem("premiumMessages") || "[]");
    messages.push(message);
    localStorage.setItem("premiumMessages",JSON.stringify(messages));
    $("messageInput").value = "";
    render();
  };
  render();
}

// WEATHER
function showWeather() {
  $("appContent").innerHTML = `
    <h2>Thời tiết</h2>
    <div class="note-card">
      <p>🌤️ Dữ liệu thời tiết chưa được kết nối.</p>
      <p>Đây là giao diện chờ tích hợp dịch vụ thời tiết.</p>
    </div>
  `;
}

// FILES
function showFiles() {
  $("appContent").innerHTML = `
    <h2>Tệp</h2>
    <input type="file" id="fileUpload" multiple>
    <div id="fileList"></div>
  `;

  $("fileUpload").onchange = event => {
    $("fileList").innerHTML = "";
    [...event.target.files].forEach(file => {
      const p = document.createElement("p");
      p.textContent = "📄 " + file.name + " (" + Math.round(file.size/1024) + " KB)";
      $("fileList").appendChild(p);
    });
  };
}

// STORE
function showStore() {
  $("appContent").innerHTML = `
    <h2>App Store</h2>
    <div class="note-card">
      <h3>Khám phá ứng dụng</h3>
      <p>Đây là cửa hàng ứng dụng mô phỏng.</p>
      <p>Không cài đặt được ứng dụng iOS thật.</p>
    </div>
  `;
}

// MAPS
function showMaps() {
  $("appContent").innerHTML = `
    <h2>Bản đồ</h2>
    <input id="mapSearch" placeholder="Tìm địa điểm">
    <button class="action-button" id="mapGo">Tìm trên bản đồ</button>
  `;
  $("mapGo").onclick = () => {
    const q = $("mapSearch").value.trim();
    if (q) window.open("https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(q),"_blank");
  };
}

// HEALTH
function showHealth() {
  $("appContent").innerHTML = `
    <h2>Sức khỏe</h2>
    <div class="note-card">
      <h3>❤️ Sức khỏe của bạn</h3>
      <p>Bảng điều khiển minh họa.</p>
      <p>Chưa kết nối dữ liệu sức khỏe thực tế.</p>
    </div>
  `;
}

// BASIC APPS
function showBasicApp(name) {
  $("appContent").innerHTML = `
    <h2>${name}</h2>
    <div class="note-card">
      <p>Chào mừng đến với ${name}.</p>
      <p>Ứng dụng đang ở phiên bản mô phỏng.</p>
    </div>
  `;
}

// SEARCH
$("searchButton").onclick = () => {
  const query = prompt("Bạn muốn tìm ứng dụng nào?");
  if (!query) return;
  const match = appList.find(a => a[0].toLowerCase().includes(query.toLowerCase()));
  if (match) openApp(match[0]);
  else toast("Không tìm thấy ứng dụng");
};

// CLEANUP
$("backButton").addEventListener("click", () => {
  const timer = Number($("appContent").dataset.timer);
  if (timer) clearInterval(timer);
  stopCamera();
});

$("appMore").onclick = () => toast("iPhone Simulator AI • Phiên bản 2.0");

