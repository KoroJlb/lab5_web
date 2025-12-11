/* ==============================================
   Comp. Practicum No.5. Variant 9 (FINAL HYBRID: SELECT + BUTTON)
   ============================================== */

document.addEventListener("DOMContentLoaded", () => {
    addCardStyles();          
    swapBlocks();             
    fixMenuStyles();          
    fixFooterStyles();        
    initCircleAreaConfig();   
    initMinDigitCookieLogic();
    initTextColorChange();    // <--- ТУТ ТЕПЕР І ВИДІЛЕННЯ, І КНОПКА
    initTableCreation();      
});

/* --- STYLES --- */
function addCardStyles() {
    const style = document.createElement('style');
    style.innerHTML = `
        * { box-sizing: border-box !important; }
        .box {
            display: block !important; 
            text-align: left !important;
            overflow: visible !important; 
            padding: 10px !important; 
            height: auto !important; 
            min-height: 100px; 
        }
        /* Підвал */
        .box.b7 {
            display: flex !important;
            flex-direction: row !important;
            justify-content: space-between !important;
            align-items: center !important;
            padding: 0 20px !important;
        }
        .b7 div, .b7 h3 { margin: 0 !important; padding: 0 !important; }

        /* Картки */
        .task-card {
            background: #ffffff;
            border: 1px solid #ccc;
            border-radius: 6px;
            padding: 8px;
            width: 100%; 
            margin-top: 10px; 
            margin-bottom: 5px;
            box-shadow: 0 1px 3px rgba(0,0,0,0.1);
            text-align: center; 
        }
        .task-card h4 {
            margin: 0 0 5px 0;
            font-size: 11px;
            font-weight: bold;
            color: #333;
            border-bottom: 1px solid #eee;
            padding-bottom: 3px;
        }
        .task-card input[type="text"], 
        .task-card input[type="number"] {
            width: 100%; 
            padding: 4px;
            margin-bottom: 5px;
            border: 1px solid #aaa;
            border-radius: 3px;
            font-size: 11px;
            text-align: center;
        }
        .task-card button {
            width: 100%;
            padding: 6px 0;
            font-size: 11px;
            background-color: #4CAF50;
            color: white;
            border: none;
            border-radius: 3px;
            cursor: pointer;
        }
        .task-card button:hover { background-color: #45a049; }
        .result-text {
            font-size: 11px;
            font-weight: bold;
            margin-top: 5px;
            color: #000;
            background: #e8f5e9;
            padding: 2px;
        }
    `;
    document.head.appendChild(style);
}

/* 1. SWAP CONTENT */
function swapBlocks() {
    const block1 = document.querySelector('.b1');
    const block6 = document.querySelector('.b6');
    if (block1 && block6) {
        const temp = block1.innerHTML;
        block1.innerHTML = block6.innerHTML;
        block6.innerHTML = temp;
    }
}

/* --- FIX FOOTER --- */
function fixFooterStyles() {
    const footer = document.querySelector('.b7');
    if (footer) {
        footer.style.display = 'flex !important';
        footer.style.flexDirection = 'row !important';
        footer.style.justifyContent = 'space-between !important';
        footer.style.alignItems = 'center !important';
        footer.style.textAlign = 'left !important';
        const children = footer.children;
        for (let i = 0; i < children.length; i++) {
            children[i].style.margin = '0';
            children[i].style.padding = '0';
        }
    }
}

/* --- FIX MENU IN BLOCK 6 --- */
function fixMenuStyles() {
    const block6 = document.querySelector('.b6');
    if (!block6) return;

    block6.style.display = 'flex !important';
    block6.style.flexDirection = 'column';
    block6.style.justifyContent = 'center';
    block6.style.alignItems = 'center';
    block6.style.textAlign = 'center';

    const innerDiv = block6.querySelector('div');
    if (innerDiv) {
        innerDiv.style.position = 'static';
        innerDiv.style.width = '100%';
        innerDiv.style.display = 'flex';
        innerDiv.style.flexDirection = 'column';
        innerDiv.style.alignItems = 'center';
    }
    const h3 = block6.querySelector('h3');
    if (h3) {
        h3.style.position = 'static';
        h3.style.margin = '0 0 5px 0';
        h3.style.width = '100%';
        h3.style.textAlign = 'center';
    }
    const nav = block6.querySelector('nav');
    if (nav) {
        nav.style.display = 'flex';
        nav.style.flexDirection = 'column';
        nav.style.gap = '2px';
        nav.style.width = '100%';
        nav.style.alignItems = 'center';
        nav.style.fontSize = '12px';
    }
    const divider = block6.querySelector('nav > div[style*="border-left"]');
    if(divider) divider.style.display = 'none';
}

/* 2. CIRCLE AREA */
function initCircleAreaConfig() {
    const block5 = document.querySelector('.b5');
    const container = document.createElement('div');
    container.className = 'task-card';
    container.innerHTML = `
        <h4>S Кола</h4>
        <input type="number" id="radiusInput" placeholder="Радіус (r)">
        <button onclick="calculateArea()">Рах.</button>
        <div id="areaResult" class="result-text" style="display:none"></div>
    `;
    block5.appendChild(container);
}

window.calculateArea = function() {
    const r = document.getElementById('radiusInput').value;
    const out = document.getElementById('areaResult');
    if(r) {
        out.style.display = 'block';
        out.innerHTML = `S = ${(Math.PI*r*r).toFixed(1)}`;
    }
}

/* 3. MIN DIGIT (COOKIES) */
function initMinDigitCookieLogic() {
    const block5 = document.querySelector('.b5');
    const cookieName = "minDigitResult";
    const getCookie = (name) => {
        const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
        if (match) return match[2];
    }
    const saved = getCookie(cookieName);

    if (saved) {
        setTimeout(() => {
            if(confirm(`Cookies: мін ${saved}. Видалити?`)) {
                document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
                location.reload();
            }
        }, 500);
    } else {
        const container = document.createElement('div');
        container.className = 'task-card';
        container.style.marginTop = '8px'; 
        container.innerHTML = `
            <h4>Мін. Цифра</h4>
            <input type="number" id="digitInput" placeholder="Число">
            <button id="btnFind" style="background:#2196F3">Зберегти</button>
        `;
        block5.appendChild(container);

        document.getElementById('btnFind').onclick = () => {
            const val = document.getElementById('digitInput').value;
            if (val) {
                const min = Math.min(...val.split('').map(Number));
                alert(`Мін: ${min}. Оновлюю...`);
                document.cookie = `${cookieName}=${min}; path=/;`;
                location.reload();
            }
        };
    }
}

/* 4. TEXT COLOR (HYBRID: SELECT + BUTTON) */
function initTextColorChange() {
    const block6 = document.querySelector('.b6'); 
    const savedColor = localStorage.getItem('block6Color');
    
    // Функція фарбування
    const paintBlock = (color) => {
        block6.style.color = color;
        const all = block6.getElementsByTagName('*');
        for(let el of all) {
            if(!el.closest('.task-card')) el.style.color = color;
        }
        localStorage.setItem('block6Color', color);
    };

    if (savedColor) {
        paintBlock(savedColor);
    }

    const container = document.createElement('div');
    container.className = 'task-card';
    container.innerHTML = `
        <h4>Колір</h4>
        <div style="font-size:10px; margin-bottom:5px; color:#888;">
            Виділи текст або натисни кнопку
        </div>
        <div style="display: flex; gap: 3px; align-items: center;">
            <input type="color" id="picker" value="#ff0000" style="width:30px; height:30px; padding:0; border:none; cursor:pointer;">
            <input type="text" id="triggerInput" value="Виділи мене" style="margin:0; flex-grow:1; font-size:11px;">
        </div>
        <button id="applyColorBtn" style="margin-top:5px; font-size:10px;">Застосувати</button>
    `;
    block6.appendChild(container);

    const input = document.getElementById('triggerInput');
    const picker = document.getElementById('picker');
    const btn = document.getElementById('applyColorBtn');

    // 1. Спосіб для ПК: Виділення тексту
    input.addEventListener('select', () => {
        paintBlock(picker.value);
    });

    // 2. Спосіб для Телефона: Кнопка
    btn.addEventListener('click', () => {
        paintBlock(picker.value);
    });
}

/* 5. TABLE (HYBRID: CLICK + HOVER) */
function initTableCreation() {
    const block4 = document.querySelector('.b4');
    const container = document.createElement('div');
    container.className = 'task-card';
    block4.appendChild(container);

    const createTable = () => {
        localStorage.setItem('savedTable', 'yes');
        showTable(container);
    };

    if (localStorage.getItem('savedTable')) {
        showTable(container);
    } else {
        container.innerHTML = `
            <h4>Таблиця</h4>
            <div style="font-size:10px; margin-bottom:5px;">Наведи (ПК) або Тапни (Моб):</div>
            <div id="hoverTrigger" style="
                width: 40px; 
                height: 40px; 
                background: #eee; 
                border: 1px dashed #999;
                margin: 0 auto;
                display:flex; align-items:center; justify-content:center;
                cursor: pointer;">🖱️</div>
        `;
        
        const trigger = document.getElementById('hoverTrigger');
        trigger.addEventListener('mouseout', createTable); // Для ПК
        trigger.addEventListener('click', createTable);    // Для Телефона
    }
}

function showTable(container) {
    container.innerHTML = `
        <h4>Дані</h4>
        <table border="1" style="width:100%; font-size:10px; border-collapse:collapse; text-align:center;">
           <tr><td>1</td><td>OK</td></tr>
           <tr><td>2</td><td>JS</td></tr>
        </table>
        <button onclick="localStorage.removeItem('savedTable'); location.reload();" style="margin-top:5px; background:#e53935;">Х</button>
    `;
}