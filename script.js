const openBtn = document.getElementById('openmodal');
const modal = document.getElementById('playermodal');

const closeBtn = document.getElementById('closemodal');
const playerform = document.querySelector('#add-form');
const anuller = document.querySelector('#anuller-button');

const namep = document.querySelector('#player-name');
const numberp = document.querySelector('#player-number');

let selectedRole = "";

const roleButtons = document.querySelectorAll('#playermodal .add-position button');

roleButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
        selectedRole = btn.dataset.role;
        roleButtons.forEach(function (b) {
            b.classList.remove('ring-2', 'ring-white');
        });
        btn.classList.add('ring-2', 'ring-white'); // highlights the chosen button
    });
});

function resetRole() {
    selectedRole = "";
    roleButtons.forEach(function (b) {
        b.classList.remove('ring-2', 'ring-white');
    });
}

openBtn.addEventListener('click', function () {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
});

function closeModal() {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    playerform.reset();
    resetRole();
}

closeBtn.addEventListener('click', closeModal);
anuller.addEventListener('click', closeModal);

modal.addEventListener('click', function (event) {
    if (event.target === modal) closeModal();
});

const roleColors = {
    gardien: 'bg-amber-400',
    defenseur: 'bg-blue-500',
    milieu: 'bg-green-500',
    attaquant: 'bg-red-500'
};

const selectedTitle = document.querySelector('#selected-player');

let selectedId = null;

// slot position

const slotSelect = document.querySelector('#players-list');

const players = JSON.parse(localStorage.getItem("localstoragedata")) || [];

function sendtolocalstorage() {
    localStorage.setItem("localstoragedata", JSON.stringify(players));
}

function renderField() {
    // reset all cells (GB, DC, ...)
    slotSelect.querySelectorAll('option').forEach(function (option) {
        if (option.value === "") return;
        const cell = document.querySelector('.' + option.value);
        cell.textContent = option.value.slice(0, 2).toUpperCase();
        cell.classList.remove('has-player');
    });

    // write each placed player's name
    players.forEach(function (player) {
        if (!player.slot) return;
        const cell = document.querySelector('.' + player.slot);
        if (!cell) return;
        cell.textContent = player.name;
        cell.classList.add('has-player');
    });
}

slotSelect.addEventListener('change', function () {
    if (selectedId === null || slotSelect.value === "") return;

    // free the position if someone is already there
    players.forEach(function (p) {
        if (p.slot === slotSelect.value) p.slot = "";
    });

    const index = players.findIndex(function (p) {
        return p.id === selectedId;
    });

    if (index === -1) return;

    players[index].slot = slotSelect.value;
    sendtolocalstorage();
    renderField();
});

// adding a player to the local

const addbutton = document.getElementById("ajouter");

playerform.addEventListener('submit', function (event) {
    event.preventDefault();

    if (selectedRole === "") {
        alert("Choisis un poste");
        return;
    }

    const player = {
        name: namep.value.trim(),
        id: Date.now(),
        number: numberp.value,
        role: selectedRole,
        slot: ""
    };

    players.push(player);
    sendtolocalstorage();
    renderPlayers();
    closeModal();
});

// send player card to a list

const container = document.querySelector('#players-container');
const template = document.querySelector('#player-template');

function renderPlayers() {
    container.innerHTML = "";

    players.forEach(function (player) {
        const card = template.content.firstElementChild.cloneNode(true);

        card.querySelector(".player-name").textContent = player.name;
        card.querySelector(".player-number").textContent = player.number;

        const dot = card.querySelector(".player-dot");
        if (player.role) {
            dot.classList.add(roleColors[player.role]);
        } else {
            dot.remove(); // old players saved without a position
        }

        card.addEventListener('click', function () {
            selectedId = player.id;
            selectedTitle.textContent = player.name;
            slotSelect.value = player.slot || "";
        });

        container.appendChild(card);
    });

    document.querySelector('#players-count').textContent = players.length + " joueur(s)";
}

renderPlayers();
renderField();

//// delete button

const deleteBtn = document.querySelector('#delete-btn');

deleteBtn.addEventListener('click', function () {
    if (selectedId === null) return;

    const index = players.findIndex(function (p) {
        return p.id === selectedId;
    });

    if (index === -1) return;

    players.splice(index, 1);
    sendtolocalstorage();

    selectedId = null;
    selectedTitle.textContent = "Aucun joueur sélectionné";
    slotSelect.value = "";
    renderPlayers();
    renderField();
});

///// edit modal

const editbtn = document.querySelector('#edit-btn');
const editModal = document.querySelector('#edit-modal');
const editForm = document.querySelector('#edit-form');
const editName = document.querySelector('#edit-name');
const editNumber = document.querySelector('#edit-number');

const editRoleButtons = document.querySelectorAll('#edit-modal .edit-position button');
let editRole = "";

editRoleButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
        editRole = btn.dataset.role;
        editRoleButtons.forEach(function (b) {
            b.classList.remove('ring-2', 'ring-white');
        });
        btn.classList.add('ring-2', 'ring-white');
    });
});

function resetEditRole() {
    editRole = "";
    editRoleButtons.forEach(function (b) {
        b.classList.remove('ring-2', 'ring-white');
    });
}

//// fill the inputs and open the modal

editbtn.addEventListener('click', function () {
    if (selectedId === null) return;

    const index = players.findIndex(function (p) {
        return p.id === selectedId;
    });

    if (index === -1) return;

    const player = players[index];

    editName.value = player.name;
    editNumber.value = player.number;

    resetEditRole();
    editRoleButtons.forEach(function (btn) {
        if (btn.dataset.role === player.role) {
            editRole = player.role;
            btn.classList.add('ring-2', 'ring-white');
        }
    });

    editModal.classList.remove('hidden');
    editModal.classList.add('flex');
});

///// click to save the new values

editForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const index = players.findIndex(function (p) {
        return p.id === selectedId;
    });

    if (index === -1) return;

    players[index].name = editName.value.trim();
    players[index].number = editNumber.value;
    if (editRole !== "") {
        players[index].role = editRole;
    }

    sendtolocalstorage();
    selectedTitle.textContent = players[index].name;
    renderPlayers();
    renderField();
    closeEditModal();
});

///// close the modal

function closeEditModal() {
    editModal.classList.add('hidden');
    editModal.classList.remove('flex');
    resetEditRole();
}

document.querySelector('#edit-close').addEventListener('click', closeEditModal);
document.querySelector('#edit-cancel').addEventListener('click', closeEditModal);

editModal.addEventListener('click', function (event) {
    if (event.target === editModal) closeEditModal();
});

document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    if (!modal.classList.contains('hidden')) closeModal();
    if (!editModal.classList.contains('hidden')) closeEditModal();
});
