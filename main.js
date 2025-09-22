let switchToggle = document.getElementById("switch");
let toggle = document.getElementById("toggle");
let result = document.getElementById("result");
let buttons = document.querySelectorAll(".btn");
let themeNumber = 1;
const changeTheme = () => {
    document.body.removeAttribute("class");
    if (themeNumber === 2) {
        document.body.classList.add("theme2");
        toggle.style.left = "50%";
        themeNumber++;
    } else if (themeNumber === 3) {
        document.body.classList.add("theme3");
        toggle.style.left = "80%";
        themeNumber = 1;
    } else if (themeNumber === 1) {
        toggle.style.left = "20%";
        themeNumber++;
    } else {
        toggle.style.left = "20%";
    }
};

window.onload = () => {
    changeTheme();
};
switchToggle.addEventListener("click", () => {
    changeTheme();
});

buttons.forEach((e) => {
    e.addEventListener("click", (el) => {
        result.textContent += el.target.value;
    });
});

const deleteNum = () => {
    result.textContent = result.textContent.slice(0, -1);
};

document.querySelector(".btn-delete").addEventListener("click", () => {
    deleteNum();
});

const resetScreen = () => {
    result.textContent = "";
};

document.querySelector(".btn-reset").addEventListener("click", () => {
    resetScreen();
});
document.querySelector(".btn-equal").addEventListener("click", () => {
    try {
        result.textContent = eval(result.textContent);
    } catch (error) {
        let notifications = document.querySelector(".notifications");
        notifications.classList.add("active");
        resetScreen();
        setTimeout(() => {
            notifications.classList.remove("active");
        }, 3000);
    }
});
