const complaints = [
    {
        id: 1,
        residentName: 'Rahul',
        roomNumber: 'A-101',
        contact: '9876543210',
        category: 'Water Supply',
        description: 'No water supply in the morning.',
        date: '2026-08-17',
        priority: 'High',
        status: 'Pending'
    },
    {
        id: 2,
        residentName: 'Aisha',
        roomNumber: 'B-204',
        contact: '9876543211',
        category: 'Internet',
        description: 'Wi-Fi is not working properly.',
        date: '2026-08-17',
        priority: 'Medium',
        status: 'In Progress'
    },
    {
        id: 3,
        residentName: 'Arun',
        roomNumber: 'C-105',
        contact: '9876543212',
        category: 'Electricity',
        description: 'Light is not working in the room.',
        date: '2026-08-16',
        priority: 'Low',
        status: 'Resolved'
    }
];


const state = {
    selectedComplaintID: null,
    searchText: ''
};


const complaintList = document.querySelector('#complaintList');
const complaintForm = document.querySelector('#complaintForm');
const formMessage = document.querySelector('#formMessage');
const searchInput = document.querySelector('#search');
const clearSearchButton = document.querySelector('#clearSearchButton');


console.log('Complaint data, state and DOM references ready');


function getSelectedComplaint() {

    return complaints.find(function (complaint) {
        return complaint.id == state.selectedComplaintID;
    });

}


function renderComplaints() {

    complaintList.innerHTML = '';

    const searchText = state.searchText.toLowerCase();

    const filteredComplaints = complaints.filter(function (complaint) {

        return (
            complaint.residentName.toLowerCase().includes(searchText) ||
            complaint.roomNumber.toLowerCase().includes(searchText) ||
            complaint.category.toLowerCase().includes(searchText) ||
            complaint.status.toLowerCase().includes(searchText)
        );

    });


    if (filteredComplaints.length == 0) {

        complaintList.innerHTML = `
            <p class="message">
                No complaints found.
            </p>
        `;

        return;
    }


    for (const complaint of filteredComplaints) {

        const article = document.createElement('article');

        article.className = 'complaint-card';


        if (complaint.id == state.selectedComplaintID) {

            article.classList.add('is-selected');

        }


        article.innerHTML = `
            <h3>${complaint.category}</h3>

            <p>
                <strong>Resident:</strong>
                ${complaint.residentName}
            </p>

            <p>
                <strong>Room:</strong>
                ${complaint.roomNumber}
            </p>

            <p>
                <strong>Contact:</strong>
                ${complaint.contact}
            </p>

            <p>
                <strong>Description:</strong>
                ${complaint.description}
            </p>

            <p>
                <strong>Date:</strong>
                ${complaint.date}
            </p>

            <p>
                <strong>Priority:</strong>
                ${complaint.priority}
            </p>

            <p>
                <strong>Status:</strong>
                ${complaint.status}
            </p>

            <button
                type="button"
                data-complaint-id="${complaint.id}">
                View / Update
            </button>

            <button
                type="button"
                data-delete-id="${complaint.id}">
                Delete
            </button>
        `;


        complaintList.append(article);

    }

}


complaintForm.addEventListener('submit', function (event) {

    event.preventDefault();


    const residentName =
        document.querySelector('#residentName').value.trim();

    const roomNumber =
        document.querySelector('#roomNumber').value.trim();

    const contact =
        document.querySelector('#contact').value.trim();

    const category =
        document.querySelector('#category').value;

    const description =
        document.querySelector('#description').value.trim();

    const date =
        document.querySelector('#date').value;

    const priority =
        document.querySelector('#priority').value;


    if (
        residentName == '' ||
        roomNumber == '' ||
        contact == '' ||
        category == '' ||
        description == '' ||
        date == '' ||
        priority == ''
    ) {

        formMessage.textContent =
            'Please fill in all the required fields.';

        return;
    }


    if (contact.length != 10) {

        formMessage.textContent =
            'Please enter a valid 10-digit contact number.';

        return;
    }


    const newComplaint = {

        id: complaints.length > 0
            ? complaints[complaints.length - 1].id + 1
            : 1,

        residentName: residentName,

        roomNumber: roomNumber,

        contact: contact,

        category: category,

        description: description,

        date: date,

        priority: priority,

        status: 'Pending'

    };


    complaints.push(newComplaint);


    formMessage.textContent =
        'Complaint submitted successfully!';


    complaintForm.reset();


    renderComplaints();

    saveState();

});


complaintList.addEventListener('click', function (event) {


    const viewButton =
        event.target.closest('[data-complaint-id]');


    const deleteButton =
        event.target.closest('[data-delete-id]');


    if (viewButton) {

        state.selectedComplaintID =
            Number(viewButton.dataset.complaintId);


        const selectedComplaint =
            getSelectedComplaint();


        if (selectedComplaint) {

            formMessage.textContent =
                `Selected complaint: ${selectedComplaint.category}`;

        }


        renderComplaints();

    }


    if (deleteButton) {

        const complaintID =
            Number(deleteButton.dataset.deleteId);


        const complaintIndex =
            complaints.findIndex(function (complaint) {

                return complaint.id == complaintID;

            });


        if (complaintIndex == -1) {

            formMessage.textContent =
                'Complaint not found.';

            return;

        }


        complaints.splice(complaintIndex, 1);


        state.selectedComplaintID = null;


        formMessage.textContent =
            'Complaint deleted successfully.';


        renderComplaints();

        saveState();

    }

});


searchInput.addEventListener('input', function () {

    state.searchText =
        searchInput.value.trim();


    renderComplaints();

});


clearSearchButton.addEventListener('click', function () {

    searchInput.value = '';

    state.searchText = '';

    renderComplaints();

});


function saveState() {

    localStorage.setItem(
        'pgComplaintData',
        JSON.stringify(complaints)
    );

}


function loadState() {

    const savedText =
        localStorage.getItem('pgComplaintData');


    if (!savedText) {

        return;

    }


    const savedComplaints =
        JSON.parse(savedText);


    complaints.length = 0;


    for (const complaint of savedComplaints) {

        complaints.push(complaint);

    }

}


loadState();


renderComplaints();