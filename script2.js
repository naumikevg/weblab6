document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById('collapseContainer');

    function fetchData() {
        fetch('server.php?t=' + new Date().getTime()) 
            .then(response => response.json())
            .then(data => {
                renderCollapse(data);
            })
            .catch(err => console.error("Помилка завантаження:", err));
    }

    function renderCollapse(items) {
        if (!items || items.length === 0) {
            container.innerHTML = "<p>Даних немає. Додайте їх на першій сторінці.</p>";
            return;
        }

        container.innerHTML = '';

        items.forEach(item => {
            const wrapper = document.createElement('div');
            wrapper.className = 'collapse-wrapper';

            const header = document.createElement('div');
            header.className = 'collapse-header';
            header.textContent = item.title;

            const content = document.createElement('div');
            content.className = 'collapse-content';
            content.innerHTML = `<p>${item.content}</p>`;

            header.addEventListener('click', () => {
                const isOpen = content.classList.contains('show');
                
                

                if (!isOpen) {
                    
                    content.classList.add('show');
                    header.classList.add('active');
                    content.style.maxHeight = content.scrollHeight + "px"; // Анімація висоти
                } else {
                    
                    content.classList.remove('show');
                    header.classList.remove('active');
                    content.style.maxHeight = null;
                }
            });

            wrapper.appendChild(header);
            wrapper.appendChild(content);
            container.appendChild(wrapper);
        });
    }

    fetchData();

    setInterval(fetchData, 3000);
});