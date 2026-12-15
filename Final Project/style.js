
const css = `
* {
    box-sizing: border-box;
}

body {
    margin: 0;
    padding: 30px;
    background: #10141c;
    color: white;
    font-family: Arial, sans-serif;
    text-align: center;
}

header {
    margin-bottom: 25px;
}

header h1 {
    font-size: 38px;
    margin-bottom: 10px;
}

header p {
    color: #b9c2d0;
}

.car-container {
    position: relative;
    width: 100%;
    max-width: 1000px;
    margin: auto;
}

.car-image {
    display: block;
    width: 100%;
    height: auto;
    border-radius: 12px;
}

.hotspot {
    position: absolute;
    width: 23px;
    height: 23px;
    border-radius: 50%;
    border: 3px solid white;
    background: #ffbd35;
    cursor: pointer;
    transform: translate(-50%, -50%);
    box-shadow: 0 0 10px #ffbd35, 0 0 25px #ffbd35;
    animation: pulse 1.5s infinite;
    z-index: 2;
}

.hotspot:hover {
    transform: translate(-50%, -50%) scale(1.4);
}

@keyframes pulse {
    0% {
        box-shadow: 0 0 5px #ffbd35;
    }
    50% {
        box-shadow: 0 0 25px #ffbd35, 0 0 40px #ffbd35;
    }
    100% {
        box-shadow: 0 0 5px #ffbd35;
    }
}

/* Hotspot positions */
.engine {
    left: 34%;
    top: 56%;
}

.body {
    left: 72%;
    top: 68%;
}

.windows {
    left: 66%;
    top: 27%;
}

.wheels {
    left: 78%;
    top: 83%;
}

.mirrors {
    left: 55%;
    top: 35%;
}

.part-buttons {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 12px;
    margin: 25px auto;
}

.part-buttons button {
    background: #252e3c;
    color: white;
    border: 1px solid #526176;
    border-radius: 8px;
    padding: 13px 20px;
    cursor: pointer;
    font-size: 15px;
}

.part-buttons button:hover {
    background: #ffbd35;
    color: #10141c;
}

/* Popup */
.modal {
    display: none;
    position: fixed;
    inset: 0;
    z-index: 10;
    background: rgba(0, 0, 0, 0.85);
    justify-content: center;
    align-items: center;
    padding: 20px;
}

.modal.active {
    display: flex;
}

.modal-content {
    background: #1b2431;
    width: 100%;
    max-width: 600px;
    padding: 30px;
    border-radius: 18px;
    position: relative;
    animation: appear 0.25s ease;
}

@keyframes appear {
    from {
        opacity: 0;
        transform: scale(0.85);
    }
    to {
        opacity: 1;
        transform: scale(1);
    }
}

.modal-content h2 {
    font-size: 28px;
    margin-top: 5px;
}

.modal-content img {
    width: 100%;
    max-height: 320px;
    object-fit: contain;
    border-radius: 10px;
    margin: 10px 0;
    background: #111820;
}

.modal-content p {
    color: #d4dce8;
    font-size: 17px;
    line-height: 1.6;
}

.close-button {
    position: absolute;
    top: 10px;
    right: 18px;
    border: none;
    background: transparent;
    color: white;
    font-size: 35px;
    cursor: pointer;
}

@media (max-width: 600px) {
    body {
        padding: 15px;
    }

    header h1 {
        font-size: 29px;
    }

    .hotspot {
        width: 18px;
        height: 18px;
    }

    .modal-content {
        padding: 20px;
    }
}
`;

const styleElement = document.createElement("style");
styleElement.textContent = css;
document.head.appendChild(styleElement);
