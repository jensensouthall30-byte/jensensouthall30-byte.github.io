
const parts = {
    engine: {
        title: "Engine",
        image: "engine.png",
        description: "The engine produces the power that makes the car move. It burns fuel to create energy, which is sent to the wheels through the drivetrain."
    },

    body: {
        title: "Car Body",
        image: "body.jpg",
        description: "The car body forms the outer structure of the vehicle and protects the people inside. It also helps the car move through the air more efficiently."
    },

    windows: {
        title: "Windows",
        image: "windows.jpg",
        description: "The windows allow the driver to see the road and everything around the car. They also help protect passengers from wind, rain, and outside objects. The windows were added in 1940."
    },

    wheels: {
        title: "Wheels and Brakes",
        image: "wheels.jpg",
        description: "The wheels support the car and allow it to move along the road. The brakes use friction against rotating brake components to slow down and stop the vehicle."
    },

    mirrors: {
        title: "Side Mirrors",
        image: "mirrors.jpg",
        description: "The side mirrors help the driver see vehicles and objects beside and behind the car. They make changing lanes and reversing safer by reducing blind spots."
    }
};

const modal = document.getElementById("partModal");
const title = document.getElementById("partTitle");
const image = document.getElementById("partImage");
const description = document.getElementById("partDescription");
const closeButton = document.getElementById("closeModal");

function showPart(partName) {
    const part = parts[partName];

    if (!part) return;

    title.textContent = part.title;
    image.src = part.image;
    image.alt = part.title;
    description.textContent = part.description;

    modal.classList.add("active");
}

document.querySelectorAll("[data-part]").forEach(element => {
    element.addEventListener("click", () => {
        showPart(element.dataset.part);
    });
});

function closeModal() {
    modal.classList.remove("active");
}

closeButton.addEventListener("click", closeModal);

modal.addEventListener("click", event => {
    if (event.target === modal) {
        closeModal();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeModal();
    }
});
