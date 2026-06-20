function showSection(id,clickedButton) {
    const sections = ["buying", "selling", "renting", "investing", "commercial"];

    sections.forEach(section => {
        document.getElementById(section).classList.add("d-none");

    });
    document.getElementById(id).classList.remove("d-none");
    document.querySelectorAll(".tab-btn").forEach(btn => {
        btn.classList.remove("active");
    });
    clickedButton.classList.add("active");
}