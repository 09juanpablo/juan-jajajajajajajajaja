const availableTables = [
    { number: 1, reserved: false },
    { number: 2, reserved: false },
    { number: 3, reserved: false },
    { number: 4, reserved: false },
    { number: 5, reserved: false },
    { number: 6, reserved: false },
    { number: 7, reserved: false },
    { number: 8, reserved: false },
    { number: 9, reserved: false },
    { number: 10, reserved: false },
    { number: 11, reserved: false },
    { number: 12, reserved: false },
];

document.addEventListener('DOMContentLoaded', () => {
    renderTables();
    document.getElementById('reserveButton').addEventListener('click', reserveTable);
    document.getElementById('reportButton').addEventListener('click', generateReport);
});

function renderTables() {
    const availableTablesDiv = document.getElementById('availableTables');
    const occupiedTablesDiv = document.getElementById('occupiedTables');

    availableTablesDiv.innerHTML = '';
    occupiedTablesDiv.innerHTML = '';

    availableTables.forEach(table => {
        const tableDiv = document.createElement('div');
        tableDiv.className = 'table';
        tableDiv.innerHTML = `
            <img src="img.jpeg" alt="Mesa ${table.number}">
            <div class="table-name">Mesa ${table.number}</div>
        `;

        if (!table.reserved) {
            const reserveButton = document.createElement('button');
            reserveButton.textContent = 'Reservar';
            reserveButton.onclick = () => reserveTableByNumber(table.number);
            tableDiv.appendChild(reserveButton);
            availableTablesDiv.appendChild(tableDiv);
        } else {
            occupiedTablesDiv.appendChild(tableDiv);
        }
    });
}

function reserveTableByNumber(number) {
    const table = availableTables.find(t => t.number === number);
    if (table && !table.reserved) {
        const name = prompt("Nombre del cliente:");
        if (name) {
            table.reserved = true;
            table.customer = name;
            alert(`Mesa ${number} reservada para ${name}.`);
            renderTables();
        }
    } else {
        alert('Mesa ya reservada o no existe.');
    }
}

function reserveTable() {
    const nameInput = document.getElementById('customerName');
    const tableInput = document.getElementById('tableNumber');

    const customerName = nameInput.value.trim();
    const tableNumber = parseInt(tableInput.value);

    if (!customerName || isNaN(tableNumber)) {
        alert('Por favor, complete todos los campos correctamente.');
        return;
    }

    const table = availableTables.find(t => t.number === tableNumber);

    if (!table) {
        alert('La mesa no existe.');
    } else if (table.reserved) {
        alert('Esa mesa ya está reservada.');
    } else {
        table.reserved = true;
        table.customer = customerName;
        alert(`Mesa ${tableNumber} reservada para ${customerName}.`);
        nameInput.value = '';
        tableInput.value = '';
        renderTables();
    }
}

function generateReport() {
    const reportOutput = document.getElementById('reportOutput');
    const reservedTables = availableTables.filter(t => t.reserved);

    if (reservedTables.length === 0) {
        reportOutput.textContent = 'No hay reservas registradas.';
        return;
    }

    let reportText = 'Reporte de Reservas:\n\n';

    reservedTables.forEach(table => {
        reportText += `Mesa ${table.number}: ${table.customer || 'Sin nombre'}\n`;
    });

    reportOutput.textContent = reportText;
}