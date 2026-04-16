const data = [
    { label: "Компьютеры", children: [
            { label: "Ноутбуки", children: [] },
            { label: "ПК", children: [
                    { label: "Хай-энд", children: [] },
                    { label: "Средняя сборка", children: [] },
                    { label: "Бюджетная", children: [] },
                ]},
        ]},
    { label: "Переферия", children: [
            { label: "Мониторы", children: [
                    { label: "Dell Alienware AW3423DWF", children: [] },
                    { label: "LG 27GP850-B", children: [] },
                    { label: "Xiaomi Mi Monitor 1C", children: [] },
                ]},
            { label: "Остальная перефирия", children: [] },
        ]},
];

function buildMenu(items, level) {
    const ul = document.createElement('ul');
    if (level > 0) ul.classList.add('level-' + level);

    items.forEach(function(item) {
        const hasChildren = item.children.length > 0;

        const li = document.createElement('li');

        const node = document.createElement('div');
        node.className = 'node' + (hasChildren ? '' : ' leaf-node');

        const btn = document.createElement('span');
        btn.className = 'toggle-btn';
        btn.textContent = hasChildren ? '+' : '↗';

        const label = document.createElement('span');
        label.className = 'label';
        label.textContent = item.label;

        node.appendChild(btn);
        node.appendChild(label);
        li.appendChild(node);

        if (hasChildren) {
            const childUl = buildMenu(item.children, level + 1);
            li.appendChild(childUl);

            node.addEventListener('click', function() {
                const isOpen = childUl.style.display === 'block';
                childUl.style.display = isOpen ? 'none' : 'block';
                btn.textContent = isOpen ? '+' : '−';
            });
        } else {
            node.addEventListener('click', function() {
                alert('Переход по ссылке: ' + item.label);
            });
        }

        ul.appendChild(li);
    });

    return ul;
}

const root = buildMenu(data, 0);
root.classList.add('root');
document.getElementById('menu').replaceWith(root);