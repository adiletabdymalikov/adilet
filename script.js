let list = [
    {
        id: 1,
        name: "User1",
        amount: "1000",
        createdAt:  "28.03.2024, 15:30:00",

    },
    {
        id: 2,
        name: "User2",
        amount: "2400",
        createdAt:  "21.03.2024, 16:30:00 ",
    },
    {
        id: 3,
        name: "User3",
         amount: "3800",
        createdAt:  "13.04.2024, 17:30:00",
    },
    {
        id: 4,
        name: "User4",
     amount: "4300",
        createdAt:  "11.05.2024, 18:30:00",
    },
    {
        id: 5,
        name: "User5",
         amount: "5200",
        createdAt:  "01.06.2024, 19:30:00",
    },
    {
        id: 6,
        name: "User6",
         amount: "6100",
        createdAt:  "15.06.2024, 20:30:00",
    },
    {
        id: 7,
        name: "User7",
         amount: "7200",
        createdAt:  "20.06.2024, 21:30:00",
    },
    {
        id: 8,
        name: "User8",
         amount: "8300",
        createdAt:  "25.06.2024, 22:30:00",
    },
    {
        id: 9,
        name: "User9",
         amount: "9400",
        createdAt:  "27.06.2024, 23:30:00",
    },
    {
        id: 10,
        name: "User10",
         amount: "10500",
        createdAt:  "29.06.2024, 12:30:00",
    }
];

function todolistPush2() {
    let input = document.getElementById('in1').value;
    let input2 = document.getElementById('in2').value;
    if (input !== "" && input2 !== "") {
        let newId = list.length > 0 ? list[list.length - 1].id + 1 : 1; 
        list.push({
            id: newId,
            name: input,
            amount: input2 ,
            createdAt: new Date().toLocaleString()
        });
        updateDisplay2();
        document.getElementById('in1').value = '';
        document.getElementById('in2').value = '';
    } else {
        alert('Пусто!');
    }
}

 

function updateDisplay2() {
    let text = `
        <table class="table table-bordered text-center border-box"302px;">
            <thead class="table-dark bg-warning">
                <tr>
<th>ID</th>
                    <th>Клиент</th>
                    <th>Сумма</th>
                    <th>Дата</th>
                    
                </tr>
            </thead>
            <tbody>
    `;

    for (let i = 0; i < list.length; i++) {
        text += `
            <tr class="table-light bg-primary ">
          <td>${list[i].id}</td>
                <td>${list[i].name}</td>
                <td>${list[i]. amount}</td>
                <td>${list[i].createdAt}</td>
               
            </tr>
        `;
    }

    text += `</tbody></table>`;
    document.getElementById('objects').innerHTML = text;
}
function searchPerson() {
    let val = document.getElementById("search").value.toLowerCase();
    let res = list.filter(item =>
        item.name.toLowerCase().includes(val) ||
        item.amount.toLowerCase().includes(val ||
            item.id.toLowerCase().includes(val)

        )
    );
    showPeoples(res);
}
function showPeoples(data = list) {
    let rows = `
    <table class="table table-bordered">
      <thead class="table-dark">
        <tr>
          <th>Name</th>
         <th>Amount</th>
          <th>Created At</th>
        </tr>
      </thead>
      <tbody>
  `;

    for (let i = 0; i < data.length; i++) {
        rows += `
      <tr>
        <td>${data[i].name}</td>
        <td>${data[i].createdAt}</td>
        <td>${data[i].createdAt}</td>
      </tr>
    `;
    }

    rows += `</tbody></table>`;
    document.getElementById("objects").innerHTML = rows;
}


function removeUser() {
    let input = document.getElementById('in3').value;
    let id = parseInt(input);
    let index = list.findIndex(item => item.id === id);
    if (index !== -1) {
        list.splice(index, 1);
        updateDisplay2();
        document.getElementById('in3').value = '';
    } else {
        alert('Пользователь с таким ID не найден!');

    }
}
function filterAmount() {
  const filtered = list.filter(item => item.amount >= 500 && item.amount <= 10000);
  list = filtered;
  updateDisplay2();
}


function showStats() {
  let now = new Date();
  let cutoff = new Date(now.getTime() );
  let recent = list.filter(item => new Date(item.createdAt) >= cutoff);
  let total = recent.reduce((sum, item) => sum + item.amount, 0);
  alert(`За последние 30 дней:\nКоличество заказов: ${recent.length}\nОбщая сумма: ${total}₽`);
}

function showAll() {
  list = list.sort((a, b) => a.id - b.id);
  document.getElementById("search").value = "";
  updateDisplay2();
}



    updateDisplay2();
