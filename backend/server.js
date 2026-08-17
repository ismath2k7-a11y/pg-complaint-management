const express = require('express');

const app = express();

const PORT = 3000;

app.use(express.json());


app.get('/', function (request, response) {

    response.send('PG Complaint Management API is running');

});


let complaints = [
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


app.get('/complaints', function (request, response) {

    response.status(200).json(complaints);

});


app.get('/complaints/:id', function (request, response) {

    const id = Number(request.params.id);

    const complaint = complaints.find(function (item) {

        return item.id === id;

    });


    if (!complaint) {

        return response.status(404).json({
            message: 'Complaint not found'
        });

    }


    response.status(200).json(complaint);

});


app.post('/complaints', function (request, response) {

    const newComplaint = {

        id: complaints.length > 0
            ? complaints[complaints.length - 1].id + 1
            : 1,

        residentName: request.body.residentName,

        roomNumber: request.body.roomNumber,

        contact: request.body.contact,

        category: request.body.category,

        description: request.body.description,

        date: request.body.date,

        priority: request.body.priority,

        status: 'Pending'

    };


    complaints.push(newComplaint);


    response.status(201).json({

        message: 'Complaint created successfully',

        complaint: newComplaint

    });

});


app.put('/complaints/:id', function (request, response) {

    const id = Number(request.params.id);


    const complaint = complaints.find(function (item) {

        return item.id === id;

    });


    if (!complaint) {

        return response.status(404).json({

            message: 'Complaint not found'

        });

    }


    complaint.residentName =
        request.body.residentName || complaint.residentName;

    complaint.roomNumber =
        request.body.roomNumber || complaint.roomNumber;

    complaint.contact =
        request.body.contact || complaint.contact;

    complaint.category =
        request.body.category || complaint.category;

    complaint.description =
        request.body.description || complaint.description;

    complaint.date =
        request.body.date || complaint.date;

    complaint.priority =
        request.body.priority || complaint.priority;

    complaint.status =
        request.body.status || complaint.status;


    response.status(200).json({

        message: 'Complaint updated successfully',

        complaint: complaint

    });

});


app.delete('/complaints/:id', function (request, response) {

    const id = Number(request.params.id);


    const complaintIndex = complaints.findIndex(function (item) {

        return item.id === id;

    });


    if (complaintIndex === -1) {

        return response.status(404).json({

            message: 'Complaint not found'

        });

    }


    const deletedComplaint =
        complaints.splice(complaintIndex, 1);


    response.status(200).json({

        message: 'Complaint deleted successfully',

        complaint: deletedComplaint[0]

    });

});


app.listen(PORT, function () {

    console.log(
        `PG Complaint Management API running on port ${PORT}`
    );

});