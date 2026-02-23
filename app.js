const STORAGE_USERS_KEY = "domestigo.users";
const STORAGE_ORDERS_KEY = "domestigo.orders";

const SERVICE_OPTIONS = {
  "Reparación de electrodomésticos": {
    label: "Equipo",
    values: ["Nevera", "Lavadora", "Aire acondicionado", "Microondas"],
  },
  "Plomería": {
    label: "Tipo de trabajo",
    values: ["Fuga", "Destape", "Instalación", "Cambio de grifería"],
  },
  Eléctrico: {
    label: "Área",
    values: ["Tomacorrientes", "Iluminación", "Panel eléctrico", "Cableado"],
  },
  Pintura: {
    label: "Superficie",
    values: ["Interior", "Exterior", "Techo", "Reja/Puerta"],
  },
  Mecánica: {
    label: "Servicio",
    values: ["Diagnóstico", "Mantenimiento", "Cambio de aceite", "Frenos"],
  },
  "Envío de paquetes": {
    label: "Tipo de envío",
    values: ["Local", "Nacional", "Express", "Programado"],
  },
  Limpieza: {
    label: "Tipo de limpieza",
    values: ["Hogar", "Oficina", "Post-obra", "Profunda"],
  },
};

const authView = document.getElementById("authView");
const homeView = document.getElementById("homeView");
const authForm = document.getElementById("authForm");
const authTitle = document.getElementById("authTitle");
const authSubmit = document.getElementById("authSubmit");
const authSwitchText = document.getElementById("authSwitchText");
const switchModeBtn = document.getElementById("switchModeBtn");
const logoutBtn = document.getElementById("logoutBtn");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const servicesGrid = document.getElementById("servicesGrid");
const ordersList = document.getElementById("ordersList");
const requestPanel = document.getElementById("requestPanel");
const requestTitle = document.getElementById("requestTitle");
const requestForm = document.getElementById("requestForm");
const serviceOptions = document.getElementById("serviceOptions");
const scheduleDate = document.getElementById("scheduleDate");
const urgency = document.getElementById("urgency");
const notes = document.getElementById("notes");
const customerName = document.getElementById("customerName");
const phoneNumber = document.getElementById("phoneNumber");
const address = document.getElementById("address");
const product = document.getElementById("product");
const failure = document.getElementById("failure");
const cancelRequestBtn = document.getElementById("cancelRequestBtn");

let mode = "login";
let selectedService = "";
let currentUserEmail = "";

const getUsers = () => {
  const raw = localStorage.getItem(STORAGE_USERS_KEY);
  return raw ? JSON.parse(raw) : [];
};

const saveUsers = (users) => {
  localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));
};

const getOrders = () => {
  const raw = localStorage.getItem(STORAGE_ORDERS_KEY);
  return raw ? JSON.parse(raw) : [];
};

const saveOrders = (orders) => {
  localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(orders));
};

const renderOrders = () => {
  const orders = getOrders()
    .filter((order) => order.ownerEmail && order.ownerEmail === currentUserEmail)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  ordersList.innerHTML = "";

  if (orders.length === 0) {
    const li = document.createElement("li");
    li.className = "order-item empty";
    li.textContent = "Aún no hay órdenes generadas.";
    ordersList.append(li);
    return;
  }

  orders.forEach((order) => {
    const li = document.createElement("li");
    li.className = "order-item";

    const title = document.createElement("strong");
    title.textContent = `${order.id} · ${order.service}`;

    const customerLine = document.createElement("span");
    customerLine.textContent = `Cliente: ${order.customerName} · Tel: ${order.phoneNumber}`;

    const addressLine = document.createElement("span");
    addressLine.textContent = `Dirección: ${order.address}`;

    const productLine = document.createElement("span");
    productLine.textContent = `Producto: ${order.product} · Falla: ${order.failure}`;

    const detailLine = document.createElement("span");
    detailLine.textContent = `${order.optionLabel}: ${order.optionValue}`;

    const urgencyLine = document.createElement("span");
    urgencyLine.textContent = `Urgencia: ${order.urgency} · Fecha: ${order.scheduleDate}`;

    const createdAtLine = document.createElement("small");
    createdAtLine.textContent = new Date(order.createdAt).toLocaleString("es-DO");

    li.append(
      title,
      customerLine,
      addressLine,
      productLine,
      detailLine,
      urgencyLine,
      createdAtLine,
    );
    ordersList.append(li);
  });
};

const showHome = () => {
  authView.classList.add("hidden");
  homeView.classList.remove("hidden");
  renderOrders();
};

const showAuth = () => {
  currentUserEmail = "";
  homeView.classList.add("hidden");
  authView.classList.remove("hidden");
  authForm.reset();
};

const setMode = (nextMode) => {
  mode = nextMode;

  if (mode === "register") {
    authTitle.textContent = "Crear cuenta";
    authSubmit.textContent = "Registrarme";
    authSwitchText.innerHTML =
      '¿Ya tienes cuenta? <button id="switchModeBtn" class="text-link" type="button">Inicia sesión aquí</button>';
  } else {
    authTitle.textContent = "Iniciar sesión";
    authSubmit.textContent = "Iniciar";
    authSwitchText.innerHTML =
      'Regístrate aquí <button id="switchModeBtn" class="text-link" type="button">si no tienes cuenta</button>';
  }

  document.getElementById("switchModeBtn").addEventListener("click", () => {
    setMode(mode === "login" ? "register" : "login");
  });
};

const openRequestPanel = (serviceName) => {
  selectedService = serviceName;
  const config = SERVICE_OPTIONS[serviceName];
  if (!config) return;

  requestTitle.textContent = `Configurar: ${serviceName}`;
  serviceOptions.innerHTML = `
    <label for="serviceDetail">${config.label}</label>
    <select id="serviceDetail" required>
      <option value="">Selecciona una opción</option>
      ${config.values.map((value) => `<option>${value}</option>`).join("")}
    </select>
  `;

  requestForm.reset();
  requestPanel.classList.remove("hidden");
};

const closeRequestPanel = () => {
  requestPanel.classList.add("hidden");
  requestForm.reset();
  selectedService = "";
};

const createOrder = ({
  service,
  customerNameValue,
  phoneNumberValue,
  addressValue,
  productValue,
  failureValue,
  optionLabel,
  optionValue,
  urgencyValue,
  date,
  notesValue,
}) => {
  const orders = getOrders();
  const id = `OS-${String(orders.length + 1).padStart(4, "0")}`;

  orders.push({
    id,
    service,
    customerName: customerNameValue,
    phoneNumber: phoneNumberValue,
    address: addressValue,
    product: productValue,
    failure: failureValue,
    optionLabel,
    optionValue,
    urgency: urgencyValue,
    scheduleDate: date,
    notes: notesValue,
    ownerEmail: currentUserEmail,
    createdAt: new Date().toISOString(),
  });

  saveOrders(orders);
  renderOrders();
  alert(`Orden creada: ${id} para ${service}`);
};

if (authForm && switchModeBtn && logoutBtn && servicesGrid && ordersList && requestForm) {
  switchModeBtn.addEventListener("click", () => setMode("register"));

  authForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value.trim();

    if (!email || !password) return;

    const users = getUsers();
    const existing = users.find((u) => u.email === email);

    if (mode === "register") {
      if (existing) {
        alert("Este correo ya está registrado. Inicia sesión.");
        return;
      }

      users.push({ email, password });
      saveUsers(users);
      currentUserEmail = email;
      showHome();
      return;
    }

    if (!existing || existing.password !== password) {
      alert("Credenciales incorrectas.");
      return;
    }

    currentUserEmail = email;
    showHome();
  });

  servicesGrid.addEventListener("click", (event) => {
    const btn = event.target.closest(".request-btn");
    if (!btn) return;

    const card = btn.closest(".service-card");
    const serviceName = card?.dataset?.service;
    if (!serviceName) return;

    openRequestPanel(serviceName);
  });

  requestForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const detailField = document.getElementById("serviceDetail");
    const config = SERVICE_OPTIONS[selectedService];

    if (
      !selectedService ||
      !config ||
      !customerName.value.trim() ||
      !phoneNumber.value.trim() ||
      !address.value.trim() ||
      !product.value.trim() ||
      !failure.value.trim() ||
      !detailField?.value ||
      !scheduleDate.value ||
      !urgency.value
    ) {
      return;
    }

    createOrder({
      service: selectedService,
      customerNameValue: customerName.value.trim(),
      phoneNumberValue: phoneNumber.value.trim(),
      addressValue: address.value.trim(),
      productValue: product.value.trim(),
      failureValue: failure.value.trim(),
      optionLabel: config.label,
      optionValue: detailField.value,
      urgencyValue: urgency.value,
      date: scheduleDate.value,
      notesValue: notes.value.trim(),
    });

    closeRequestPanel();
  });

  cancelRequestBtn.addEventListener("click", closeRequestPanel);

  logoutBtn.addEventListener("click", () => {
    setMode("login");
    closeRequestPanel();
    showAuth();
  });
}
