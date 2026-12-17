const composerProfiles = {
    "古賀政男": {
        birth: "1904",
        death: "1978",
        image: "",
        introduction: ``,
        source: ""
    },

    "服部良一": {
        birth: "1907",
        death: "1993",
        image: "",
        introduction: ``,
        source: ""
    },

    "藤山一郎":{
        birth:"",
        death:"",
        image:"",
        introduction:``,
        source:""
    },
};

function renderComposerMenu() {
    const menu = document.getElementById("composer-menu");
    if (!menu) return;

    menu.innerHTML = "";

    Object.keys(composerProfiles).forEach(name => {
        const button = document.createElement("button");
        button.textContent = name;
        menu.appendChild(button);
    });
}

document.addEventListener("DOMContentLoaded", renderComposerMenu);
