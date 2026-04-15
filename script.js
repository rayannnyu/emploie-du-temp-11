const choicesSection = document.getElementById('choicesSection');
const openScheduleButton = document.getElementById('openScheduleButton');
const openCalculatorButton = document.getElementById('openCalculatorButton');
const openCalendarButton = document.getElementById('openCalendarButton');
const openClockButton = document.getElementById('openClockButton');
const openTimerButton = document.getElementById('openTimerButton');
const openAlarmButton = document.getElementById('openAlarmButton');
const scheduleModule = document.getElementById('scheduleModule');
const calculatorModule = document.getElementById('calculatorModule');
const calendarModule = document.getElementById('calendarModule');
const clockModule = document.getElementById('clockModule');
const timerModule = document.getElementById('timerModule');
const alarmModule = document.getElementById('alarmModule');
const backScheduleButton = document.getElementById('backScheduleButton');
const backCalculatorButton = document.getElementById('backCalculatorButton');
const backCalendarButton = document.getElementById('backCalendarButton');
const backClockButton = document.getElementById('backClockButton');
const backTimerButton = document.getElementById('backTimerButton');
const backAlarmButton = document.getElementById('backAlarmButton');
const startTimeInput = document.getElementById('startTime');
const endTimeInput = document.getElementById('endTime');
const timeArrowButtons = document.querySelectorAll('.time-arrow');
const scheduleTableBody = document.querySelector('#scheduleTable tbody');
const calculatorScreen = document.getElementById('calculatorScreen');
const calcButtons = document.querySelectorAll('.calc-button');
const clearButton = document.getElementById('clearButton');
const equalsButton = document.getElementById('equalsButton');
const prevMonthButton = document.getElementById('prevMonth');
const nextMonthButton = document.getElementById('nextMonth');
const calendarTitle = document.getElementById('calendarTitle');
const calendarBody = document.getElementById('calendarBody');
const calendarYearInput = document.getElementById('calendarYearInput');
const clockTime = document.getElementById('clockTime');
const clockDate = document.getElementById('clockDate');
const timerHoursInput = document.getElementById('timerHours');
const timerMinutesInput = document.getElementById('timerMinutes');
const timerSecondsInput = document.getElementById('timerSeconds');
const timerStartButton = document.getElementById('timerStartButton');
const timerStopButton = document.getElementById('timerStopButton');
const timerResetButton = document.getElementById('timerResetButton');
const timerDisplay = document.getElementById('timerDisplay');
const alarmTimeInput = document.getElementById('alarmTime');
const alarmLabelInput = document.getElementById('alarmLabel');
const alarmAddButton = document.getElementById('alarmAddButton');
const alarmStopButton = document.getElementById('alarmStopButton');
const alarmList = document.getElementById('alarmList');
const openSnakeButton = document.getElementById('openSnakeButton');
const openContactsButton = document.getElementById('openContactsButton');
const openSettingsButton = document.getElementById('openSettingsButton');
const themeButtons = document.querySelectorAll('.theme-button');
const contactsModule = document.getElementById('contactsModule');
const backContactsButton = document.getElementById('backContactsButton');
const addContactButton = document.getElementById('addContactButton');
const contactSearchInput = document.getElementById('contactSearchInput');
const contactList = document.getElementById('contactList');
const contactEditor = document.getElementById('contactEditor');
const contactDeleteConfirm = document.getElementById('contactDeleteConfirm');
const contactDeleteConfirmYes = document.getElementById('contactDeleteConfirmYes');
const contactDeleteConfirmNo = document.getElementById('contactDeleteConfirmNo');
const contactForm = document.getElementById('contactForm');
const contactPhotoInput = document.getElementById('contactPhotoInput');
const contactPhotoPreview = document.getElementById('contactPhotoPreview');
const contactFirstNameInput = document.getElementById('contactFirstName');
const contactLastNameInput = document.getElementById('contactLastName');
const contactPhoneInput = document.getElementById('contactPhone');
const contactEmailInput = document.getElementById('contactEmail');
const contactSaveButton = document.getElementById('contactSaveButton');
const contactCancelButton = document.getElementById('contactCancelButton');
const snakeModule = document.getElementById('snakeModule');
const settingsModule = document.getElementById('settingsModule');
const backSnakeButton = document.getElementById('backSnakeButton');
const backSettingsButton = document.getElementById('backSettingsButton');
const snakeScoreDisplay = document.getElementById('snakeScore');
const snakeBestScoreDisplay = document.getElementById('snakeBestScore');
const snakeCanvas = document.getElementById('snakeCanvas');
const snakeRestartButton = document.getElementById('snakeRestartButton');
const snakeGameOverMessage = document.getElementById('snakeGameOverMessage');
const clockFontSelect = document.getElementById('clockFontSelect');
const days = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const months = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
let calendarDate = new Date();
let calculatorValue = '0';
let calculatorClearNext = false;
let clockInterval = null;
let timerState = { seconds: 30, interval: null, running: false };
let alarms = [];
let lastAlarmMinute = null;
let alarmSoundInterval = null;
let alarmCheckInterval = null;
let currentContactEditingId = null;
let currentUser = null;
let currentUserData = null;

const loginOverlay = document.getElementById('loginOverlay');
const loginForm = document.getElementById('loginForm');
const loginUsernameInput = document.getElementById('loginUsername');
const loginPasswordInput = document.getElementById('loginPassword');
const loginMessage = document.getElementById('loginMessage');
const logoutButton = document.getElementById('logoutButton');
const appShell = document.getElementById('appShell');
const topBar = document.getElementById('topBar');
const topUserInfo = document.getElementById('topUserInfo');
const currentUserNameSpan = document.getElementById('currentUserName');
const currentUserRoleSpan = document.getElementById('currentUserRole');
const userManagementSection = document.getElementById('userManagementSection');
const userManageNotice = document.getElementById('userManageNotice');
const userCreateForm = document.getElementById('userCreateForm');
const newUsernameInput = document.getElementById('newUsername');
const newPasswordInput = document.getElementById('newPassword');
const newRoleSelect = document.getElementById('newRole');
const accountList = document.getElementById('accountList');

const USERS_KEY = 'appUsers';
const CURRENT_USER_KEY = 'currentUser';

function formatHourLabel(hour) {
  return `${hour}h`;
}

function getUsers() {
  const raw = localStorage.getItem(USERS_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getUserByUsername(username) {
  if (!username) return null;
  return getUsers().find((user) => user.username === username) || null;
}

function saveCurrentUser(username) {
  localStorage.setItem(CURRENT_USER_KEY, username);
}

function clearCurrentUser() {
  localStorage.removeItem(CURRENT_USER_KEY);
}

function getStorageKey(key, username = currentUser?.username) {
  return `user:${username}:${key}`;
}

function loadCurrentUserData() {
  if (!currentUser) return;
  const key = getStorageKey('siteData', currentUser.username);
  const raw = localStorage.getItem(key);
  if (!raw) {
    currentUserData = {
      theme: 'blue',
      scheduleState: { start: '08:00', end: '18:00', cells: {} },
      alarms: [],
      snakeBestScore: 0,
      clockFont: 'Inter, sans-serif',
    };
    saveCurrentUserData();
    return;
  }
  try {
    currentUserData = JSON.parse(raw);
  } catch {
    currentUserData = {
      theme: 'blue',
      scheduleState: { start: '08:00', end: '18:00', cells: {} },
      alarms: [],
      snakeBestScore: 0,
      clockFont: 'Inter, sans-serif',
    };
  }
}

function saveCurrentUserData() {
  if (!currentUser || !currentUserData) return;
  const key = getStorageKey('siteData', currentUser.username);
  localStorage.setItem(key, JSON.stringify(currentUserData));
}

function ensureContactsData() {
  if (!currentUserData) return;
  if (!Array.isArray(currentUserData.contacts)) {
    currentUserData.contacts = [];
  }
}

function loadContacts() {
  ensureContactsData();
  return currentUserData.contacts;
}

function saveContacts() {
  ensureContactsData();
  saveCurrentUserData();
}

function findContactById(contactId) {
  if (!currentUserData || !Array.isArray(currentUserData.contacts)) return null;
  return currentUserData.contacts.find((contact) => contact.id === contactId) || null;
}

function showContactEditor(contact = null) {
  if (!contactEditor) return;
  contactEditor.classList.remove('hidden');
  contactForm.reset();
  contactPhotoPreview.src = '';
  contactPhotoPreview.classList.add('hidden');
  contactFirstNameInput.value = contact ? contact.firstName : '';
  contactLastNameInput.value = contact ? contact.lastName : '';
  contactPhoneInput.value = contact ? contact.phone : '';
  contactEmailInput.value = contact ? contact.email : '';
  if (contact && contact.photo) {
    contactPhotoPreview.src = contact.photo;
    contactPhotoPreview.classList.remove('hidden');
  }
  currentContactEditingId = contact ? contact.id : null;
  const title = document.getElementById('contactEditorTitle');
  if (title) {
    title.textContent = contact ? 'Modifier le contact' : 'Nouveau contact';
  }
}

function hideContactEditor() {
  if (!contactEditor) return;
  contactEditor.classList.add('hidden');
  contactForm.reset();
  contactPhotoPreview.src = '';
  contactPhotoPreview.classList.add('hidden');
  currentContactEditingId = null;
}

function renderContacts(filter = '') {
  if (!contactList || !currentUserData) return;
  ensureContactsData();
  const query = filter.trim().toLowerCase();
  contactList.innerHTML = '';
  const contacts = currentUserData.contacts.filter((contact) => {
    if (!query) return true;
    return [contact.firstName, contact.lastName, contact.phone, contact.email].some((value) =>
      value && value.toLowerCase().includes(query),
    );
  });
  if (contacts.length === 0) {
    const emptyMessage = document.createElement('div');
    emptyMessage.className = 'contact-empty';
    emptyMessage.textContent = query ? 'Aucun contact trouvé.' : 'Aucun contact enregistré.';
    contactList.appendChild(emptyMessage);
    return;
  }
  contacts.forEach((contact) => {
    const card = document.createElement('div');
    card.className = 'contact-card';
    card.innerHTML = `
      <div class="contact-card-left">
        <div class="contact-avatar-wrapper">
          ${contact.photo ? `<img class="contact-avatar" src="${contact.photo}" alt="Photo ${contact.firstName}" />` : '<div class="contact-avatar-placeholder">?</div>'}
        </div>
        <div>
          <div class="contact-name">${contact.firstName} ${contact.lastName}</div>
          <div class="contact-phone">${contact.phone}</div>
          <div class="contact-email">${contact.email || ''}</div>
        </div>
      </div>
      <div class="contact-actions">
        <button class="action-button" type="button" data-action="edit" data-id="${contact.id}">Modifier</button>
        <button class="action-button" type="button" data-action="delete" data-id="${contact.id}">Supprimer</button>
      </div>
    `;
    contactList.appendChild(card);
  });
}

function handleContactPhotoChange(event) {
  const file = event.target.files?.[0];
  if (!file) {
    contactPhotoPreview.src = '';
    contactPhotoPreview.classList.add('hidden');
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    contactPhotoPreview.src = reader.result;
    contactPhotoPreview.classList.remove('hidden');
  };
  reader.readAsDataURL(file);
}

function saveContactFromForm(event) {
  event.preventDefault();
  if (!currentUserData) return;
  ensureContactsData();
  const firstName = contactFirstNameInput.value.trim();
  const lastName = contactLastNameInput.value.trim();
  const phone = contactPhoneInput.value.trim();
  const email = contactEmailInput.value.trim();
  const photo = contactPhotoPreview.src || '';
  if (!firstName || !lastName || !phone) {
    alert('Veuillez renseigner le prénom, le nom et le téléphone.');
    return;
  }
  if (currentContactEditingId) {
    currentUserData.contacts = currentUserData.contacts.map((contact) => {
      if (contact.id !== currentContactEditingId) return contact;
      return { ...contact, firstName, lastName, phone, email, photo };
    });
  } else {
    currentUserData.contacts.push({
      id: Date.now(),
      firstName,
      lastName,
      phone,
      email,
      photo,
    });
  }
  saveContacts();
  renderContacts(contactSearchInput.value);
  hideContactEditor();
}

let pendingContactDeleteId = null;

function askDeleteContact(contactId) {
  if (!contactDeleteConfirm) return;
  pendingContactDeleteId = contactId;
  contactDeleteConfirm.classList.remove('hidden');
}

function deleteContact(contactId) {
  if (!currentUserData) return;
  currentUserData.contacts = currentUserData.contacts.filter((contact) => contact.id !== contactId);
  saveContacts();
  renderContacts(contactSearchInput.value);
}

function cancelDeleteContact() {
  pendingContactDeleteId = null;
  if (contactDeleteConfirm) {
    contactDeleteConfirm.classList.add('hidden');
  }
}

function handleContactListClick(event) {
  const button = event.target.closest('button');
  if (!button) return;
  const action = button.dataset.action;
  const contactId = Number(button.dataset.id);
  if (action === 'edit') {
    const contact = findContactById(contactId);
    if (contact) showContactEditor(contact);
  }
  if (action === 'delete') {
    askDeleteContact(contactId);
  }
}

function initializeContactsInterface() {
  ensureContactsData();
  renderContacts('');
}

function initializeApp() {
  loadCurrentUserData();
  updateUserBanner();
  if (isAdmin(currentUser)) {
    userManageNotice.textContent = 'Vous pouvez créer, modifier et supprimer des comptes selon votre rôle.';
  } else {
    userManageNotice.textContent = 'Les utilisateurs n’ont pas le droit de gérer les comptes.';
  }
  renderUserManagement();
  initializeContactsInterface();
  loadTheme();
  updateSchedule();
  loadScheduleState();
  loadAlarms();
  renderAlarms();
  loadSnakeBestScore();
  clockFontSelect.value = currentUserData.clockFont || 'Inter, sans-serif';
  clockTime.style.fontFamily = clockFontSelect.value;
  clockDate.style.fontFamily = clockFontSelect.value;
  setTimerFromInputs();
  updateClock();
  if (!clockInterval) {
    clockInterval = setInterval(updateClock, 1000);
  }
  if (!alarmCheckInterval) {
    alarmCheckInterval = setInterval(checkAlarms, 1000);
  }
}

function initializeDefaultUsers() {
  const users = getUsers();
  const hasFounder = users.some((user) => user.role === 'founder');
  if (!hasFounder) {
    users.push({ username: 'rayan', password: '122333', role: 'founder' });
    saveUsers(users);
  }
}

function isFounder(user) {
  return user && user.role === 'founder';
}

function isAdmin(user) {
  return user && (user.role === 'admin' || user.role === 'founder');
}

function canManageAccount(targetUser) {
  if (!currentUser || !targetUser) return false;
  if (currentUser.username === targetUser.username) return true;
  if (isFounder(currentUser)) return true;
  if (currentUser.role === 'admin') {
    return targetUser.role === 'user';
  }
  return false;
}

function showLogin(message = '') {
  loginOverlay.classList.remove('hidden');
  topBar.classList.add('hidden');
  if (appShell) appShell.classList.add('hidden');
  loginMessage.textContent = message;
}

function hideLogin() {
  loginOverlay.classList.add('hidden');
  topBar.classList.remove('hidden');
  if (appShell) appShell.classList.remove('hidden');
}

function updateUserBanner() {
  if (!currentUser) return;
  topUserInfo.textContent = `${currentUser.username} (${currentUser.role})`;
  currentUserNameSpan.textContent = currentUser.username;
  currentUserRoleSpan.textContent = currentUser.role;
}

function initializeApp() {
  loadCurrentUserData();
  updateUserBanner();
  if (isAdmin(currentUser)) {
    userManageNotice.textContent = 'Vous pouvez créer, modifier et supprimer des comptes selon votre rôle.';
  } else {
    userManageNotice.textContent = 'Les utilisateurs n’ont pas le droit de gérer les comptes.';
  }
  renderUserManagement();
  loadTheme();
  updateSchedule();
  loadScheduleState();
  loadAlarms();
  renderAlarms();
  loadSnakeBestScore();
  clockFontSelect.value = currentUserData.clockFont || 'Inter, sans-serif';
  clockTime.style.fontFamily = clockFontSelect.value;
  clockDate.style.fontFamily = clockFontSelect.value;
  setTimerFromInputs();
  updateClock();
  if (!clockInterval) {
    clockInterval = setInterval(updateClock, 1000);
  }
  if (!alarmCheckInterval) {
    alarmCheckInterval = setInterval(checkAlarms, 1000);
  }
}

function authenticateFromStorage() {
  const storedUsername = localStorage.getItem(CURRENT_USER_KEY);
  const user = getUserByUsername(storedUsername);
  if (user) {
    currentUser = user;
    return true;
  }
  return false;
}

function handleLogin(event) {
  event.preventDefault();
  const username = loginUsernameInput.value.trim();
  const password = loginPasswordInput.value.trim();
  const user = getUserByUsername(username);
  if (!user || user.password !== password) {
    showLogin('Utilisateur ou mot de passe incorrect.');
    return;
  }
  currentUser = user;
  saveCurrentUser(user.username);
  hideLogin();
  initializeApp();
}

function logout() {
  clearCurrentUser();
  currentUser = null;
  currentUserData = null;
  showLogin();
}

function createUserAccount(event) {
  event.preventDefault();
  if (!currentUser || !isAdmin(currentUser)) return;
  const username = newUsernameInput.value.trim();
  const password = newPasswordInput.value.trim();
  const role = newRoleSelect.value;
  if (!username || !password) return;
  if (getUserByUsername(username)) {
    alert('Ce nom d’utilisateur existe déjà.');
    return;
  }
  const users = getUsers();
  users.push({ username, password, role });
  saveUsers(users);
  localStorage.removeItem(`user:${username}:siteData`);
  newUsernameInput.value = '';
  newPasswordInput.value = '';
  newRoleSelect.value = 'user';
  renderUserManagement();
}

function canEditRole(targetUser) {
  if (!currentUser || !targetUser) return false;
  if (targetUser.username === 'rayan') return false;
  if (isFounder(currentUser)) return true;
  if (currentUser.role === 'admin') {
    return targetUser.role === 'user';
  }
  return false;
}

function renameUserStorage(oldUsername, newUsername) {
  if (!oldUsername || !newUsername || oldUsername === newUsername) return;
  const oldKey = `user:${oldUsername}:siteData`;
  const newKey = `user:${newUsername}:siteData`;
  const raw = localStorage.getItem(oldKey);
  if (raw) {
    localStorage.setItem(newKey, raw);
    localStorage.removeItem(oldKey);
  }
}

function saveEditedUser(oldUsername, newUsername, password, role) {
  const targetUser = getUserByUsername(oldUsername);
  if (!targetUser || !currentUser) return;
  if (!newUsername) return;
  const normalizedNewUsername = newUsername.trim();
  if (!normalizedNewUsername) return;
  if (normalizedNewUsername !== oldUsername && getUserByUsername(normalizedNewUsername)) {
    alert('Ce nom d’utilisateur existe déjà.');
    return;
  }
  const users = getUsers().map((user) => {
    if (user.username !== oldUsername) return user;
    return {
      ...user,
      username: normalizedNewUsername,
      password: password || user.password,
      role: role || user.role,
    };
  });
  saveUsers(users);
  renameUserStorage(oldUsername, normalizedNewUsername);
  if (currentUser.username === oldUsername) {
    currentUser = getUserByUsername(normalizedNewUsername);
    saveCurrentUser(currentUser.username);
    if (currentUserData) {
      saveCurrentUserData();
    }
  }
  renderUserManagement();
  updateUserBanner();
}

function openEditForm(entry, user) {
  entry.innerHTML = '';
  const form = document.createElement('form');
  form.className = 'account-edit-form';

  const usernameLabel = document.createElement('label');
  usernameLabel.className = 'form-field';
  usernameLabel.innerHTML = `<span>Identifiant</span>`;
  const usernameInput = document.createElement('input');
  usernameInput.type = 'text';
  usernameInput.value = user.username;
  usernameInput.disabled = user.username === 'rayan';
  usernameLabel.appendChild(usernameInput);

  const passwordLabel = document.createElement('label');
  passwordLabel.className = 'form-field';
  passwordLabel.innerHTML = `<span>Nouveau mot de passe</span>`;
  const passwordInput = document.createElement('input');
  passwordInput.type = 'password';
  passwordInput.placeholder = 'Laissez vide pour ne pas changer';
  passwordLabel.appendChild(passwordInput);

  const roleLabel = document.createElement('label');
  roleLabel.className = 'form-field';
  roleLabel.innerHTML = `<span>Rôle</span>`;
  const roleSelect = document.createElement('select');
  if (user.role === 'founder') {
    const option = document.createElement('option');
    option.value = 'founder';
    option.textContent = 'Fondateur';
    roleSelect.appendChild(option);
    roleSelect.value = 'founder';
    roleSelect.disabled = true;
  } else {
    const roles = ['user', 'admin'];
    roles.forEach((roleOption) => {
      const option = document.createElement('option');
      option.value = roleOption;
      option.textContent = roleOption === 'admin' ? 'Administrateur' : 'Utilisateur';
      roleSelect.appendChild(option);
    });
    roleSelect.value = user.role;
    if (!canEditRole(user)) {
      roleSelect.disabled = true;
    }
  }
  roleLabel.appendChild(roleSelect);

  const actionRow = document.createElement('div');
  actionRow.className = 'account-actions';

  const saveButton = document.createElement('button');
  saveButton.className = 'action-button';
  saveButton.type = 'submit';
  saveButton.textContent = 'Enregistrer';

  const cancelButton = document.createElement('button');
  cancelButton.className = 'action-button';
  cancelButton.type = 'button';
  cancelButton.textContent = 'Annuler';
  cancelButton.addEventListener('click', (event) => {
    event.preventDefault();
    renderUserManagement();
  });

  actionRow.appendChild(saveButton);
  actionRow.appendChild(cancelButton);

  form.appendChild(usernameLabel);
  form.appendChild(passwordLabel);
  form.appendChild(roleLabel);
  form.appendChild(actionRow);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const newUsername = usernameInput.value.trim();
    const newPassword = passwordInput.value.trim();
    const selectedRole = roleSelect.value;
    if (newUsername !== user.username && user.username === 'rayan') {
      alert('Le compte principal ne peut pas changer d’identifiant.');
      return;
    }
    if (selectedRole !== user.role && !canEditRole(user)) {
      alert('Vous ne pouvez pas changer le rôle de ce compte.');
      return;
    }
    if (user.role === 'founder' && selectedRole !== 'founder') {
      alert('Le rôle fondateur ne peut pas être changé.');
      return;
    }
    saveEditedUser(user.username, newUsername, newPassword, selectedRole);
  });

  entry.appendChild(form);
}

function deleteUserAccount(username) {
  if (!currentUser) return;
  if (username === 'rayan') {
    alert('Le compte principal ne peut pas être supprimé.');
    return;
  }
  const targetUser = getUserByUsername(username);
  if (!targetUser || !canManageAccount(targetUser)) {
    alert('Vous ne pouvez pas supprimer ce compte.');
    return;
  }
  if (!confirm(`Supprimer le compte ${username} ?`)) return;
  const users = getUsers().filter((user) => user.username !== username);
  saveUsers(users);
  localStorage.removeItem(`user:${username}:siteData`);
  renderUserManagement();
}

function renderUserManagement() {
  if (!currentUser) return;
  accountList.innerHTML = '';
  const users = getUsers();
  const canManage = isAdmin(currentUser);
  if (!canManage) {
    userCreateForm.classList.add('hidden');
    userManageNotice.textContent = 'Vous pouvez modifier vos préférences, mais pas les autres comptes.';
  } else {
    userCreateForm.classList.remove('hidden');
    userManageNotice.textContent = 'Gérez les comptes utilisateurs depuis cette page.';
  }
  users.forEach((user) => {
    const entry = document.createElement('div');
    entry.className = 'account-entry';

    const info = document.createElement('div');
    info.className = 'account-entry-info';
    const roleLabel = user.role === 'founder' ? 'Fondateur' : user.role === 'admin' ? 'Administrateur' : 'Utilisateur';
    info.innerHTML = `
      <div><strong>${user.username}</strong></div>
      <div>${roleLabel}</div>
    `;
    entry.appendChild(info);

    const actions = document.createElement('div');
    actions.className = 'account-actions';

    if (canManageAccount(user)) {
      const editButton = document.createElement('button');
      editButton.className = 'action-button';
      editButton.type = 'button';
      editButton.textContent = 'Modifier';
      editButton.addEventListener('click', () => openEditForm(entry, user));
      actions.appendChild(editButton);
    }

    if (user.username !== 'rayan' && isAdmin(currentUser) && canManageAccount(user)) {
      const deleteButton = document.createElement('button');
      deleteButton.className = 'action-button';
      deleteButton.type = 'button';
      deleteButton.textContent = 'Supprimer';
      deleteButton.addEventListener('click', () => deleteUserAccount(user.username));
      actions.appendChild(deleteButton);
    }

    if (actions.children.length > 0) {
      entry.appendChild(actions);
    }
    accountList.appendChild(entry);
  });
}

function clearAllModules() {
  scheduleModule.classList.add('module-hidden');
  calculatorModule.classList.add('module-hidden');
  calendarModule.classList.add('module-hidden');
  clockModule.classList.add('module-hidden');
  timerModule.classList.add('module-hidden');
  alarmModule.classList.add('module-hidden');
  snakeModule.classList.add('module-hidden');
  settingsModule.classList.add('module-hidden');
}

function rebootAppUI() {
  clearAllModules();
  choicesSection.classList.remove('module-hidden');
}

function resetAppForLogin() {
  clearAllModules();
  choicesSection.classList.remove('module-hidden');
}

function onRoleChange(newTheme) {
  clockFontSelect.value = newTheme;
}

function saveUserPreferences() {
  saveCurrentUserData();
}

function saveAlarmState() {
  if (currentUserData) {
    currentUserData.alarms = alarms;
    saveCurrentUserData();
  }
}

function createScheduleRows(startHour, endHour) {
  scheduleTableBody.innerHTML = '';

  for (let hour = startHour; hour < endHour; hour += 1) {
    const row = document.createElement('tr');
    const labelCell = document.createElement('td');
    labelCell.textContent = formatHourLabel(hour);
    row.appendChild(labelCell);

    for (let i = 0; i < 7; i += 1) {
      const cell = document.createElement('td');
      const cellContent = document.createElement('div');
      cellContent.className = 'cell-edit';
      cellContent.contentEditable = 'true';
      cellContent.dataset.day = days[i];
      cellContent.dataset.hour = hour;
      cell.appendChild(cellContent);
      row.appendChild(cell);
    }

    scheduleTableBody.appendChild(row);
  }
}

function parseHour(value) {
  return value ? Number(value.split(':')[0]) : null;
}

function clampHour(hour) {
  return Math.max(0, Math.min(23, hour));
}

function updateSchedule() {
  const startHour = parseHour(startTimeInput.value);
  const endHour = parseHour(endTimeInput.value);
  if (startHour === null || endHour === null || startHour >= endHour) return;
  createScheduleRows(startHour, endHour + 1);
}

function updateHourInput(inputId, step) {
  const input = document.getElementById(inputId);
  const currentHour = parseHour(input.value);
  if (currentHour === null) return;
  const nextHour = clampHour(currentHour + step);
  input.value = `${nextHour.toString().padStart(2, '0')}:00`;
  updateSchedule();
}

function saveScheduleState() {
  const cells = {};
  document.querySelectorAll('.cell-edit').forEach((cell) => {
    const key = `${cell.dataset.day}-${cell.dataset.hour}`;
    cells[key] = cell.textContent;
  });
  if (currentUserData) {
    currentUserData.scheduleState = {
      start: startTimeInput.value,
      end: endTimeInput.value,
      cells,
    };
    saveCurrentUserData();
  }
}

function loadScheduleState() {
  if (!currentUserData || !currentUserData.scheduleState) return;
  const saved = currentUserData.scheduleState;
  if (saved.start) startTimeInput.value = saved.start;
  if (saved.end) endTimeInput.value = saved.end;
  updateSchedule();
  requestAnimationFrame(() => {
    document.querySelectorAll('.cell-edit').forEach((cell) => {
      const key = `${cell.dataset.day}-${cell.dataset.hour}`;
      if (saved.cells && saved.cells[key]) {
        cell.textContent = saved.cells[key];
      }
    });
  });
}

function saveAlarms() {
  if (currentUserData) {
    currentUserData.alarms = alarms;
    saveCurrentUserData();
  }
}

function loadAlarms() {
  if (currentUserData && Array.isArray(currentUserData.alarms)) {
    alarms = currentUserData.alarms;
  } else {
    alarms = [];
  }
}

function setTheme(theme) {
  const themes = ['red', 'yellow', 'blue', 'white', 'black', 'gray'];
  themes.forEach((name) => document.body.classList.remove(`theme-${name}`));
  document.body.classList.add(`theme-${theme}`);
  if (currentUserData) {
    currentUserData.theme = theme;
    saveCurrentUserData();
  }
}

function loadTheme() {
  if (!currentUserData) return;
  setTheme(currentUserData.theme || 'blue');
}

let snakeInterval = null;
let snakeDirection = 'right';
let snakeBody = [];
let snakeFood = null;
let snakeScore = 0;
let snakeBestScore = 0;
const snakeGridSize = 16;
let snakeCellSize = snakeCanvas.width / snakeGridSize;
let snakeActive = false;

function loadSnakeBestScore() {
  snakeBestScore = currentUserData && typeof currentUserData.snakeBestScore === 'number'
    ? currentUserData.snakeBestScore
    : 0;
  snakeBestScoreDisplay.textContent = snakeBestScore;
}

function saveSnakeBestScore() {
  if (currentUserData) {
    currentUserData.snakeBestScore = snakeBestScore;
    saveCurrentUserData();
  }
}

function setSnakeScore(score) {
  snakeScore = score;
  snakeScoreDisplay.textContent = snakeScore;
  if (snakeScore > snakeBestScore) {
    snakeBestScore = snakeScore;
    snakeBestScoreDisplay.textContent = snakeBestScore;
    saveSnakeBestScore();
  }
}

function spawnSnakeFood() {
  let position;
  do {
    position = {
      x: Math.floor(Math.random() * snakeGridSize),
      y: Math.floor(Math.random() * snakeGridSize),
    };
  } while (snakeBody.some((segment) => segment.x === position.x && segment.y === position.y));
  snakeFood = position;
}

function renderSnake() {
  const context = snakeCanvas.getContext('2d');
  context.fillStyle = '#04060f';
  context.fillRect(0, 0, snakeCanvas.width, snakeCanvas.height);
  context.fillStyle = '#0ea5e9';
  snakeBody.forEach((segment) => {
    context.fillRect(segment.x * snakeCellSize + 1, segment.y * snakeCellSize + 1, snakeCellSize - 2, snakeCellSize - 2);
  });
  if (snakeFood) {
    context.fillStyle = '#22c55e';
    context.fillRect(snakeFood.x * snakeCellSize + 1, snakeFood.y * snakeCellSize + 1, snakeCellSize - 2, snakeCellSize - 2);
  }
}

function hideSnakeGameOver() {
  if (snakeGameOverMessage) {
    snakeGameOverMessage.classList.add('hidden');
  }
}

function showSnakeGameOver() {
  if (snakeGameOverMessage) {
    snakeGameOverMessage.classList.remove('hidden');
  }
}

function resetSnakeGame() {
  hideSnakeGameOver();
  snakeCellSize = snakeCanvas.width / snakeGridSize;
  snakeBody = [
    { x: 7, y: 8 },
    { x: 6, y: 8 },
    { x: 5, y: 8 },
  ];
  snakeDirection = 'right';
  setSnakeScore(0);
  spawnSnakeFood();
  renderSnake();
  if (!snakeInterval) {
    snakeInterval = setInterval(() => {
      if (!snakeActive) return;
      const head = { ...snakeBody[0] };
      if (snakeDirection === 'left') head.x -= 1;
      if (snakeDirection === 'right') head.x += 1;
      if (snakeDirection === 'up') head.y -= 1;
      if (snakeDirection === 'down') head.y += 1;
      const collidedWithWall = head.x < 0 || head.y < 0 || head.x >= snakeGridSize || head.y >= snakeGridSize;
      const collidedWithSelf = snakeBody.some((segment) => segment.x === head.x && segment.y === head.y);
      if (collidedWithWall || collidedWithSelf) {
        clearInterval(snakeInterval);
        snakeInterval = null;
        snakeActive = false;
        showSnakeGameOver();
        return;
      }
      snakeBody.unshift(head);
      const ateFood = snakeFood && head.x === snakeFood.x && head.y === snakeFood.y;
      if (ateFood) {
        setSnakeScore(snakeScore + 1);
        spawnSnakeFood();
      } else {
        snakeBody.pop();
      }
      renderSnake();
    }, 120);
  }
  snakeActive = true;
}

function changeSnakeDirection(direction) {
  if (direction === 'left' && snakeDirection === 'right') return;
  if (direction === 'right' && snakeDirection === 'left') return;
  if (direction === 'up' && snakeDirection === 'down') return;
  if (direction === 'down' && snakeDirection === 'up') return;
  snakeDirection = direction;
}

function stopSnakeGame() {
  snakeActive = false;
  if (snakeInterval) {
    clearInterval(snakeInterval);
    snakeInterval = null;
  }
}

function showAlarmOverlay(alarm) {
  // Overlay disabled: on garde seulement l'alarme sonore.
}

function hideAlarmOverlay() {
  stopAlarmSound();
}

function formatTimerDisplay(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function updateTimerDisplay() {
  timerDisplay.textContent = formatTimerDisplay(timerState.seconds);
}

function playBeep() {
  const context = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = 'triangle';
  oscillator.frequency.setValueAtTime(880, context.currentTime);
  gain.gain.setValueAtTime(0.35, context.currentTime);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start();
  oscillator.stop(context.currentTime + 0.8);
}

function startAlarmSound() {
  if (alarmSoundInterval) return;
  alarmSoundInterval = setInterval(playBeep, 900);
}

function stopAlarmSound() {
  if (alarmSoundInterval) {
    clearInterval(alarmSoundInterval);
    alarmSoundInterval = null;
  }
}

function setTimerFromInputs() {
  const hours = Number(timerHoursInput.value) || 0;
  const minutes = Number(timerMinutesInput.value) || 0;
  const seconds = Number(timerSecondsInput.value) || 0;
  timerState.seconds = hours * 3600 + minutes * 60 + seconds;
  updateTimerDisplay();
}

function startTimer() {
  if (timerState.running) return;
  if (timerState.seconds <= 0) return;
  timerState.running = true;
  timerState.interval = setInterval(() => {
    timerState.seconds -= 1;
    updateTimerDisplay();
    if (timerState.seconds <= 0) {
      stopTimer();
      startAlarmSound();
    }
  }, 1000);
}

function stopTimer() {
  timerState.running = false;
  clearInterval(timerState.interval);
  timerState.interval = null;
  stopAlarmSound();
}

function resetTimer() {
  stopTimer();
  setTimerFromInputs();
}

function addAlarm() {
  const time = alarmTimeInput.value;
  const label = alarmLabelInput.value.trim() || 'Réveil';
  if (!time) return;
  alarms.push({ id: Date.now(), time, label, enabled: true });
  alarmTimeInput.value = '';
  alarmLabelInput.value = '';
  renderAlarms();
}

function toggleAlarm(id) {
  alarms = alarms.map((alarm) => {
    if (alarm.id !== id) return alarm;
    const updated = { ...alarm, enabled: !alarm.enabled };
    if (!updated.enabled) {
      stopAlarmSound();
    }
    return updated;
  });
  renderAlarms();
}

function editAlarm(id) {
  const alarm = alarms.find((entry) => entry.id === id);
  if (!alarm) return;
  const newTime = prompt('Nouvelle heure (HH:MM)', alarm.time);
  const newLabel = prompt('Nouveau nom', alarm.label);
  if (newTime) alarm.time = newTime;
  if (newLabel !== null) alarm.label = newLabel;
  renderAlarms();
}

function deleteAlarm(id) {
  alarms = alarms.filter((alarm) => alarm.id !== id);
  renderAlarms();
}

function renderAlarms() {
  alarmList.innerHTML = '';
  alarms.forEach((alarm) => {
    const entry = document.createElement('div');
    entry.className = 'alarm-entry';
    entry.innerHTML = `
      <div class="alarm-entry-info">
        <div class="alarm-entry-time">${alarm.time}</div>
        <div>${alarm.label}</div>
        <div class="alarm-status">${alarm.enabled ? 'Activé' : 'Désactivé'}</div>
      </div>
      <div class="alarm-entry-actions">
        <button class="alarm-button ${alarm.enabled ? 'active' : 'inactive'}" type="button" data-action="toggle" data-id="${alarm.id}">${alarm.enabled ? '✔' : '✗'}</button>
        <button class="alarm-button" type="button" data-action="edit" data-id="${alarm.id}">Modifier</button>
        <button class="alarm-button inactive" type="button" data-action="delete" data-id="${alarm.id}">Supprimer</button>
      </div>
    `;
    alarmList.appendChild(entry);
  });
  saveAlarms();
}

function checkAlarms() {
  const now = new Date();
  const timeString = now.toTimeString().slice(0, 5);
  if (lastAlarmMinute === timeString) return;
  const triggeredAlarm = alarms.find((alarm) => alarm.enabled && alarm.time === timeString);
  if (triggeredAlarm) {
    startAlarmSound();
    lastAlarmMinute = timeString;
  }
}

timeArrowButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const inputId = button.dataset.input;
    const step = Number(button.dataset.step);
    updateHourInput(inputId, step);
  });
});

[startTimeInput, endTimeInput].forEach((input) => {
  input.addEventListener('change', updateSchedule);
});

scheduleTableBody.addEventListener('input', (event) => {
  const target = event.target;
  if (target && target.classList.contains('cell-edit')) {
    saveScheduleState();
  }
});

scheduleTableBody.addEventListener('blur', (event) => {
  const target = event.target;
  if (target && target.classList.contains('cell-edit')) {
    saveScheduleState();
  }
}, true);

function showModule(module) {
  choicesSection.classList.add('module-hidden');
  scheduleModule.classList.add('module-hidden');
  calculatorModule.classList.add('module-hidden');
  calendarModule.classList.add('module-hidden');
  clockModule.classList.add('module-hidden');
  timerModule.classList.add('module-hidden');
  alarmModule.classList.add('module-hidden');
  snakeModule.classList.add('module-hidden');
  contactsModule.classList.add('module-hidden');
  settingsModule.classList.add('module-hidden');
  module.classList.remove('module-hidden');
}

openScheduleButton.addEventListener('click', () => showModule(scheduleModule));
openCalculatorButton.addEventListener('click', () => showModule(calculatorModule));
openCalendarButton.addEventListener('click', () => showModule(calendarModule));
openClockButton.addEventListener('click', () => showModule(clockModule));
openTimerButton.addEventListener('click', () => showModule(timerModule));
openAlarmButton.addEventListener('click', () => showModule(alarmModule));

backScheduleButton.addEventListener('click', () => {
  scheduleModule.classList.add('module-hidden');
  choicesSection.classList.remove('module-hidden');
});

backCalculatorButton.addEventListener('click', () => {
  calculatorModule.classList.add('module-hidden');
  choicesSection.classList.remove('module-hidden');
});

backCalendarButton.addEventListener('click', () => {
  calendarModule.classList.add('module-hidden');
  choicesSection.classList.remove('module-hidden');
});

backClockButton.addEventListener('click', () => {
  clockModule.classList.add('module-hidden');
  choicesSection.classList.remove('module-hidden');
});

backTimerButton.addEventListener('click', () => {
  timerModule.classList.add('module-hidden');
  choicesSection.classList.remove('module-hidden');
});

backAlarmButton.addEventListener('click', () => {
  alarmModule.classList.add('module-hidden');
  choicesSection.classList.remove('module-hidden');
  hideAlarmOverlay();
});

timerStartButton.addEventListener('click', startTimer);
timerStopButton.addEventListener('click', stopTimer);
timerResetButton.addEventListener('click', resetTimer);

alarmStopButton.addEventListener('click', stopAlarmSound);

timerHoursInput.addEventListener('change', setTimerFromInputs);
timerMinutesInput.addEventListener('change', setTimerFromInputs);
timerSecondsInput.addEventListener('change', setTimerFromInputs);

alarmAddButton.addEventListener('click', addAlarm);

alarmList.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  const action = button.dataset.action;
  const id = Number(button.dataset.id);
  if (action === 'toggle') toggleAlarm(id);
  if (action === 'edit') editAlarm(id);
  if (action === 'delete') deleteAlarm(id);
});

alarmStopButton.addEventListener('click', stopAlarmSound);

openSnakeButton.addEventListener('click', () => {
  showModule(snakeModule);
  resetSnakeGame();
});

openContactsButton.addEventListener('click', () => {
  showModule(contactsModule);
  renderContacts(contactSearchInput.value);
});

openSettingsButton.addEventListener('click', () => showModule(settingsModule));

backContactsButton.addEventListener('click', () => {
  contactsModule.classList.add('module-hidden');
  choicesSection.classList.remove('module-hidden');
  hideContactEditor();
});

addContactButton.addEventListener('click', () => {
  showContactEditor();
});

contactSearchInput.addEventListener('input', () => {
  renderContacts(contactSearchInput.value);
});

contactPhotoInput.addEventListener('change', handleContactPhotoChange);
contactForm.addEventListener('submit', saveContactFromForm);
contactCancelButton.addEventListener('click', () => {
  hideContactEditor();
});

if (contactDeleteConfirmYes) {
  contactDeleteConfirmYes.addEventListener('click', () => {
    if (pendingContactDeleteId !== null) {
      deleteContact(pendingContactDeleteId);
      cancelDeleteContact();
    }
  });
}
if (contactDeleteConfirmNo) {
  contactDeleteConfirmNo.addEventListener('click', cancelDeleteContact);
}

contactList.addEventListener('click', handleContactListClick);

themeButtons.forEach((button) => {
  button.addEventListener('click', () => {
    setTheme(button.dataset.theme);
  });
});

loginForm.addEventListener('submit', handleLogin);
logoutButton.addEventListener('click', logout);
userCreateForm.addEventListener('submit', createUserAccount);

backSnakeButton.addEventListener('click', () => {
  snakeModule.classList.add('module-hidden');
  choicesSection.classList.remove('module-hidden');
  stopSnakeGame();
});

backSettingsButton.addEventListener('click', () => {
  settingsModule.classList.add('module-hidden');
  choicesSection.classList.remove('module-hidden');
});

snakeRestartButton.addEventListener('click', resetSnakeGame);

clockFontSelect.addEventListener('change', () => {
  clockTime.style.fontFamily = clockFontSelect.value;
  clockDate.style.fontFamily = clockFontSelect.value;
  if (currentUserData) {
    currentUserData.clockFont = clockFontSelect.value;
    saveCurrentUserData();
  }
});

function setCalculatorScreen(value) {
  calculatorScreen.textContent = value;
}

document.addEventListener('keydown', (event) => {
  if (calculatorModule.classList.contains('module-hidden')) return;
  const active = document.activeElement;
  if (active && (active.tagName === 'INPUT' || active.isContentEditable)) return;

  if (event.key === 'Backspace') {
    handleCalculatorInput('back');
    setCalculatorScreen(calculatorValue);
    event.preventDefault();
    return;
  }

  if (event.key === 'Enter' || event.key === '=') {
    handleCalculatorInput('=');
    setCalculatorScreen(calculatorValue);
    event.preventDefault();
    return;
  }

  if (event.key.toLowerCase() === 'c') {
    handleCalculatorInput('C');
    setCalculatorScreen(calculatorValue);
    event.preventDefault();
    return;
  }

  if (/^[0-9.]$/.test(event.key) || ['+', '-', '*', '/'].includes(event.key)) {
    handleCalculatorInput(event.key);
    setCalculatorScreen(calculatorValue);
    event.preventDefault();
  }
});

document.addEventListener('keydown', (event) => {
  if (snakeModule.classList.contains('module-hidden')) return;
  if (!snakeActive) return;
  switch (event.key) {
    case 'ArrowUp':
    case 'z':
    case 'Z':
      changeSnakeDirection('up');
      event.preventDefault();
      break;
    case 'ArrowDown':
    case 's':
    case 'S':
      changeSnakeDirection('down');
      event.preventDefault();
      break;
    case 'ArrowLeft':
    case 'q':
    case 'Q':
      changeSnakeDirection('left');
      event.preventDefault();
      break;
    case 'ArrowRight':
    case 'd':
    case 'D':
      changeSnakeDirection('right');
      event.preventDefault();
      break;
    default:
      break;
  }
});

function updateClock() {
  const now = new Date();
  clockTime.textContent = now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  clockDate.textContent = now.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

function handleCalculatorInput(value) {
  if (calculatorClearNext) {
    calculatorValue = '0';
    calculatorClearNext = false;
  }

  if (value === 'C') {
    calculatorValue = '0';
    return;
  }

  if (value === 'back') {
    if (calculatorValue === 'Erreur') {
      calculatorValue = '0';
      return;
    }
    calculatorValue = calculatorValue.slice(0, -1) || '0';
    return;
  }

  if (value === '=') {
    try {
      const result = Function(`return ${calculatorValue.replace(/×/g, '*').replace(/÷/g, '/')} `)();
      calculatorValue = String(result ?? '0');
    } catch {
      calculatorValue = 'Erreur';
    }
    calculatorClearNext = true;
    return;
  }

  if (calculatorValue === 'Erreur') {
    calculatorValue = '0';
  }

  if (calculatorValue === '0' && /^[0-9]$/.test(value)) {
    calculatorValue = value;
    return;
  }

  calculatorValue += value;
}

calcButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const value = button.dataset.value;
    if (!value) return;
    if (value === 'C') {
      calculatorValue = '0';
    } else if (value === '=') {
      handleCalculatorInput('=');
    } else {
      handleCalculatorInput(value);
    }
    setCalculatorScreen(calculatorValue);
  });
});

clearButton.addEventListener('click', () => {
  calculatorValue = '0';
  setCalculatorScreen(calculatorValue);
});

equalsButton.addEventListener('click', () => {
  handleCalculatorInput('=');
  setCalculatorScreen(calculatorValue);
});

function renderCalendar() {
  const year = calendarDate.getFullYear();
  const month = calendarDate.getMonth();
  calendarTitle.textContent = `${months[month]} ${year}`;
  calendarYearInput.value = year;

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  calendarBody.innerHTML = '';

  let day = 1;
  for (let row = 0; row < 6; row += 1) {
    const tr = document.createElement('tr');
    for (let col = 0; col < 7; col += 1) {
      const td = document.createElement('td');
      if (row === 0 && col < firstDay) {
        td.innerHTML = '';
      } else if (day <= daysInMonth) {
        const today = new Date();
        const isToday = today.getFullYear() === year && today.getMonth() === month && today.getDate() === day;
        const dayButton = document.createElement('button');
        dayButton.type = 'button';
        dayButton.className = 'calendar-day';
        dayButton.textContent = day;
        if (isToday) {
          dayButton.classList.add('today', 'active');
        }
        dayButton.addEventListener('click', () => {
          document.querySelectorAll('.calendar-day').forEach((btn) => btn.classList.remove('active'));
          dayButton.classList.add('active');
        });
        td.appendChild(dayButton);
        day += 1;
      }
      tr.appendChild(td);
    }
    calendarBody.appendChild(tr);
    if (day > daysInMonth) break;
  }
}

prevMonthButton.addEventListener('click', () => {
  calendarDate.setMonth(calendarDate.getMonth() - 1);
  renderCalendar();
});

nextMonthButton.addEventListener('click', () => {
  calendarDate.setMonth(calendarDate.getMonth() + 1);
  renderCalendar();
});

calendarYearInput.addEventListener('change', () => {
  const year = parseInt(calendarYearInput.value, 10);
  if (!Number.isNaN(year)) {
    calendarDate.setFullYear(year);
    renderCalendar();
  }
});

initializeDefaultUsers();
if (authenticateFromStorage()) {
  hideLogin();
  initializeApp();
} else {
  showLogin();
}
setCalculatorScreen(calculatorValue);
