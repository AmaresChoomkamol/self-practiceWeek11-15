import Keycloak from "keycloak-js";

const API_BASE_URL = "/intproj25/sy3/itb-ecors/api/v1";

const keycloak = new Keycloak({
    url: "https://bscit.sit.kmutt.ac.th/intproj25/ft/keycloak/",
    realm: "itb-ecors",
    clientId: "itb-ecors-sy3",
});
window.keycloak = keycloak;

async function api(url, options = {}) {
    const headers = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${keycloak.token}`, 
    };
    const res = await fetch(API_BASE_URL + url, { ...options, headers });
    return res;
}

async function initAuth(studentId, userFullname, signOutBtn, loadStatus) {
    try {
        const auth = await keycloak.init({
            onLoad: "login-required", 
            checkLoginIframe: false,
        });

        if (!auth) return;

        studentId.value = keycloak.tokenParsed.preferred_username;
        userFullname.textContent = `Welcome, ${keycloak.tokenParsed.name}`; 

        signOutBtn.addEventListener("click", () => {
            keycloak.logout({ redirectUri: window.location.origin + "/intproj25/sy3/itb-ecors/" });
        });

        await loadStatus();
    } catch (err) {
        console.error(err);
    }
}