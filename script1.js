document.addEventListener("DOMContentLoaded", () => {
    const inpTitle = document.getElementById('inpTitle');
    const inpContent = document.getElementById('inpContent');
    const btnAdd = document.getElementById('btnAdd');
    const previewList = document.getElementById('previewList');
    const btnSave = document.getElementById('btnSave');
    const statusMessage = document.getElementById('statusMessage');

    let items = [];

    function renderList() {
        if (items.length === 0) {
            previewList.innerHTML = '<i style="color:gray">Список порожній</i>';
            return;
        }
        
        previewList.innerHTML = '';
        items.forEach((item, index) => {
            const div = document.createElement('div');
            div.className = 'preview-item';
            div.innerHTML = `
                <span><b>${item.title}</b></span>
                <button onclick="removeItem(${index})" style="background:red; padding:2px 6px; margin-left:10px;">X</button>
            `;
            previewList.appendChild(div);
        });
    }

    window.removeItem = function(index) {
        items.splice(index, 1);
        renderList();
    };

    btnAdd.addEventListener('click', () => {
        const title = inpTitle.value.trim();
        const content = inpContent.value.trim();

        if (!title || !content) {
            alert("Будь ласка, заповніть заголовок і текст!");
            return;
        }

        items.push({ title, content });
        inpTitle.value = '';
        inpContent.value = '';
        renderList();
    });

    btnSave.addEventListener('click', () => {
        statusMessage.textContent = "Збереження...";
        statusMessage.style.color = "blue";

        fetch('server.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(items)
        })
        .then(response => response.json())
        .then(data => {
            if (data.status === 'success') {
                statusMessage.textContent = "Успішно збережено!";
                statusMessage.style.color = "green";
            } else {
                statusMessage.textContent = "Помилка сервера";
                statusMessage.style.color = "red";
            }
        })
        .catch(err => {
            console.error(err);
            statusMessage.textContent = "Помилка з'єднання!";
            statusMessage.style.color = "red";
        });
    });
});