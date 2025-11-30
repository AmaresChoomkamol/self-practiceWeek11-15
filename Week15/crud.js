async function declarePlan(studentId, dropdown, api) {
    const planId = dropdown.value;
    // C - Create (POST)
    await api(`/students/${studentId}/declared-plan`, {
        method: "POST",
        body: JSON.stringify({ planId: parseInt(planId) }),
    });

}

async function changePlan(studentId, dropdown, api) {
    const planId = dropdown.value;
    // U - Update (PUT)
    await api(`/students/${studentId}/declared-plan`, {
        method: "PUT",
        body: JSON.stringify({ planId: parseInt(planId) }),
    });

}

async function confirmCancel(studentId, api) {
    // D - Delete (DELETE)
        await api(`/students/${studentId}/declared-plan`, {
            method: "DELETE"
        });

}

function showDialog(msg, mode = 'alert', onConfirm = null) {
    const dialog = document.querySelector(".ecors-dialog");
    const dialogMsg = document.querySelector(".ecors-dialog-message");
    const dialogButtons = document.querySelector(".dialog-buttons");
    
    dialogMsg.textContent = msg;
    dialogButtons.innerHTML = ''; 

    if (mode === 'confirm') {
        const cancelConfirmBtn = document.createElement("button");
        cancelConfirmBtn.onclick = () => {
            dialog.close();
            if(onConfirm) onConfirm(); 
        };
        dialogButtons.appendChild(cancelConfirmBtn);
    } 
    dialog.showModal();
}