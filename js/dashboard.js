import {
    auth,
    onAuthStateChanged,
    signOut,
    db,
    collection,
    getDocs,
    updateDoc,
    doc
} from "./firebase.js";

const table = document.getElementById("leadTable");

let leads = [];

onAuthStateChanged(auth, async (user) => {

    if (!user) {

        window.location.href = "login.html";
        return;

    }

    loadLeads();

});

async function loadLeads() {

    table.innerHTML = "";

    leads = [];

    const snapshot = await getDocs(collection(db, "leads"));

    snapshot.forEach(doc => {

        leads.push({
            id: doc.id,
            ...doc.data()
        });

    });

    display(leads);

}

function display(data) {

    table.innerHTML = "";

    data.forEach(lead => {

        table.innerHTML += `

        <tr>

            <td>${lead.name}</td>

            <td>${lead.email}</td>

            <td>${lead.budget}</td>

            <td>${lead.message}</td>

            <td>

                <select
                    class="form-select status"
                    data-id="${lead.id}">

                    <option value="New"
                        ${lead.status=="New"?"selected":""}>
                        New
                    </option>

                    <option value="Contacted"
                        ${lead.status=="Contacted"?"selected":""}>
                        Contacted
                    </option>

                    <option value="Closed"
                        ${lead.status=="Closed"?"selected":""}>
                        Closed
                    </option>

                </select>

            </td>

        </tr>

        `;

    });

    attachStatusEvents();

}
function attachStatusEvents() {

    const selects = document.querySelectorAll(".status");

    selects.forEach(select => {

        select.addEventListener("change", async (e) => {

            const id = e.target.dataset.id;

            const status = e.target.value;

            await updateDoc(doc(db, "leads", id), {

                status: status

            });

            console.log("Status Updated");

        });

    });

}
document.getElementById("search").addEventListener("keyup",(e)=>{

    const value=e.target.value.toLowerCase();

    const filtered=leads.filter(lead=>

        lead.name.toLowerCase().includes(value) ||

        lead.email.toLowerCase().includes(value)

    );

    display(filtered);

});

document.getElementById("logout").addEventListener("click",async()=>{

    await signOut(auth);

    window.location.href="login.html";

});