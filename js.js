"use strict";
const menuItems = [
    { text: 'Home', href: 'index.html' },
    { text: 'About Us', href: 'AboutUs.html' },
    { text: 'Contact Us', href: 'ContactUs.html' }
];

// Generate Menu
function generateMenu(items) {
    let html = '';
    items.forEach(item => {
        html += `<li><a href="${item.href}">${item.text}</a></li>`;
    });
    return html;
}

document.querySelector('.nav-links').innerHTML = generateMenu(menuItems);

// Contacts Data - הוספתי מאפיין favorite ברירת מחדל false
const contacts = [
    {
        name: "John Smith",
        phone: "050-1234567",
        image: "./images/John_Smith.jpg",
        email: "john.smith@gmail.com",
        address: "Tel Aviv",
        favorite: false
    },
    {
        name: "Emily Johnson",
        phone: "051-2345678",
        image: "./images/Emily_Johnson.jpg",
        email: "emily.johnson@gmail.com",
        address: "Haifa",
        favorite: true
    },
    {
        name: "Michael Levy",
        phone: "050-7894561",
        image: "./images/Michael_Levy.jpg",
        email: "michael.levy@gmail.com",
        address: "Jerusalem",
        favorite: false
    },
    {
        name: "Noly Jeris",
        phone: "054-7654112",
        image: "./images/Noly_jeris.jpg",
        email: "noly.jeris@gmail.com",
        address: "Ramat Gan",
        favorite: false
    }
];

// Elements
const contactList = document.querySelector('.contact-list');
const contactCountSpan = document.querySelector('.contact-count');
const searchInput = document.querySelector('.contact-search');
const addBtn = document.querySelector('.add-btn');
const deleteAllBtn = document.querySelector('.delete-btn');
const detailsPopup = document.querySelector('.details-popup');
const addPopup = document.querySelector('.add-popup');

// Render Contacts
function renderContacts(list = contacts) {
    contactList.innerHTML = "";

    // קודם תמיין לפי favorite (מועדפים בראש), ואחר כך לפי שם
    list.sort((a, b) => {
        if (a.favorite === b.favorite) {
            return a.name.localeCompare(b.name);
        }
        return b.favorite - a.favorite; // true לפני false
    });

    const count = list.length;
    let countText = '';
    if (count === 0) {
        countText = ' none';
    } else if (count === 1) {
        countText = '1 people';
    } else {
        countText = `${count} people`;
    }
    contactCountSpan.textContent = countText;

    if (count === 0) {
        contactList.innerHTML = '<p class="no-contacts">No contacts available</p>';
        return;
    }
    list.forEach((contact, index) => {
        const li = document.createElement('li');
        li.classList.add('contact');
        li.innerHTML = `
            <img src="${contact.image}" alt="Picture of ${contact.name}" />
            <div class="contact-show">
                <h3>${contact.name} <span>${contact.phone}</span></h3>
            </div>
            <div class="contact-buttons">
            <button class="favorite-btn" title="Toggle Favorite" data-index="${index}">
                   <img src="${contact.favorite ? './images/star.png' : './images/emptystar.png'}" alt="Favorite" />
                </button>
                <button class="info-btn" title="Info" data-index="${index}">
                    <img src="./images/info.png" alt="Info" />
                </button>
                <button class="edit-btn" title="Edit" data-index="${index}">
                    <img src="./images/Edit.png" alt="Edit" />
                </button>
                <button class="delete-contact-btn" title="Delete" data-index="${index}">
                    <img src="./images/trash.png" alt="Delete contact" />
                </button>
            </div>
        `;
        contactList.appendChild(li);
    });

    // מאזינים לכפתור מועדף
    document.querySelectorAll('.favorite-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const idx = e.currentTarget.dataset.index;
            contacts[idx].favorite = !contacts[idx].favorite;
            renderContacts();
        });
    });

    // Info buttons listener
    document.querySelectorAll('.info-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const idx = e.currentTarget.dataset.index;
            showPopup(contacts[idx]);
        });
    });

    // Edit buttons listener
    document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const idx = e.currentTarget.dataset.index;
            openEditPopup(idx);
        });
    });

    // Delete single contact listener
    document.querySelectorAll('.delete-contact-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const idx = e.currentTarget.dataset.index;
            if (confirm(`Delete ${contacts[idx].name}?`)) {
                contacts.splice(idx, 1);
                renderContacts();
            }
        });
    });

    // Hover effect עם classList
    document.querySelectorAll('.contact').forEach(contactItem => {
        contactItem.addEventListener('mouseover', () => {
            contactItem.classList.add('hovered');
        });
        contactItem.addEventListener('mouseout', () => {
            contactItem.classList.remove('hovered');
        });
    });
}

// Show contact details popup
function showPopup(contact) {
    detailsPopup.querySelector('.popup-name').textContent = `Name: ${contact.name}`;
    detailsPopup.querySelector('.popup-phone').textContent = `Phone: ${contact.phone}`;
    detailsPopup.querySelector('.popup-email').textContent = `Email: ${contact.email}`;
    detailsPopup.querySelector('.popup-address').textContent = `Address: ${contact.address}`;
    detailsPopup.classList.add('show');
}

// Close details popup
detailsPopup.querySelector('.popup-close-btn').addEventListener('click', () => {
    detailsPopup.classList.remove('show');
});
detailsPopup.addEventListener('click', (e) => {
    if (e.target.classList.contains('popup-overlay')) {
        detailsPopup.classList.remove('show');
    }
});

// Search input
searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filtered = contacts.filter(contact =>
        contact.name.toLowerCase().includes(searchTerm) ||
        contact.phone.includes(searchTerm) ||
        contact.email.toLowerCase().includes(searchTerm)
    );
    renderContacts(filtered);
});

// Open add contact popup
addBtn.addEventListener('click', () => {
    openAddPopup();
});

// Open edit popup
function openEditPopup(index) {
    const contact = contacts[index];

    addPopup.querySelector('.add-name').value = contact.name;
    addPopup.querySelector('.add-phone').value = contact.phone;
    addPopup.querySelector('.add-email').value = contact.email;
    addPopup.querySelector('.add-address').value = contact.address;
    addPopup.querySelector('.add-image').value = contact.image;
    addPopup.dataset.favorite = contact.favorite ? "true" : "false";

    addPopup.classList.add('show');
    addPopup.dataset.mode = 'edit';
    addPopup.dataset.index = index;
    addPopup.querySelector('h3').textContent = "Edit Contact";
}

// Open add popup for new contact
function openAddPopup() {
    addPopup.querySelector('.add-name').value = "";
    addPopup.querySelector('.add-phone').value = "";
    addPopup.querySelector('.add-email').value = "";
    addPopup.querySelector('.add-address').value = "";
    addPopup.querySelector('.add-image').value = "";
    addPopup.dataset.favorite = "false";

    addPopup.classList.add('show');
    addPopup.dataset.mode = 'add';
    delete addPopup.dataset.index;
    addPopup.querySelector('h3').textContent = "Add Contact";
}

// Close add/edit popup
addPopup.querySelectorAll('.popup-close-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        addPopup.classList.remove('show');
    });
});
addPopup.addEventListener('click', (e) => {
    if (e.target.classList.contains('popup-overlay')) {
        addPopup.classList.remove('show');
    }
});

// Save contact (add or edit)
addPopup.querySelector('.save-contact-btn').addEventListener('click', () => {
    const name = addPopup.querySelector('.add-name').value.trim();
    const phone = addPopup.querySelector('.add-phone').value.trim();
    const email = addPopup.querySelector('.add-email').value.trim();
    const address = addPopup.querySelector('.add-address').value.trim();
    const image = addPopup.querySelector('.add-image').value.trim();
    const favorite = addPopup.dataset.favorite === "true";

    if (!name || !phone) {
        alert("Name and phone are required.");
        return;
    }

    const newContact = { name, phone, email, address, image, favorite };

    const mode = addPopup.dataset.mode;
    const index = addPopup.dataset.index;

    if (mode === 'edit') {
        contacts[index] = newContact;
    } else {
        contacts.push(newContact);
    }

    addPopup.classList.remove('show');
    renderContacts();
});

// Delete all contacts
deleteAllBtn.addEventListener('click', () => {
    if (contacts.length === 0) {
        alert("No contacts to delete.");
        return;
    }

    if (confirm("Are you sure you want to delete ALL contacts?")) {
        contacts.length = 0;
        renderContacts();
    }
});

// Initial load
document.addEventListener('DOMContentLoaded', () => {
    renderContacts();
});
