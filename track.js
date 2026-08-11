const sidebar = document.getElementById("sidebar");
const sidebarToggle = document.getElementById("sidebarToggle");
const closeSidebar = document.getElementById("closeSidebar");
const sidebarBackdrop = document.getElementById("sidebarBackdrop");

const sidebarItems = document.querySelectorAll(".sidebar-item");
const contentSections = document.querySelectorAll(".content-section");

const pageTitle = document.getElementById("pageTitle");

const expenseForm = document.getElementById("expenseForm");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");

const transactionList = document.getElementById("transactionList");
const allExpenses = document.getElementById("allExpenses");

const totalExpense = document.getElementById("totalExpense");
const totalIncome = document.getElementById("totalIncome");
const balance = document.getElementById("balance");
const reportTotal = document.getElementById("reportTotal");

const balanceToggle = document.getElementById("balanceToggle");
const focusAdd = document.getElementById("focusAdd");

   //EXPENSE DATA

let expenses = JSON.parse(
    localStorage.getItem("expenses")
) || [];

   //SIDEBAR

function openSidebar() {
    sidebar.classList.add("open");
    sidebarBackdrop.classList.add("show");
}


function closeSidebarMenu() {
    sidebar.classList.remove("open");
    sidebarBackdrop.classList.remove("show");
}


sidebarToggle.addEventListener("click", openSidebar);

closeSidebar.addEventListener(
    "click",
    closeSidebarMenu
);

sidebarBackdrop.addEventListener(
    "click",
    closeSidebarMenu
);

   //NAVIGATION


function showSection(sectionId) {

    /* Remove active from all navigation items */

    sidebarItems.forEach(item => {
        item.classList.remove("active");
    });


    /* Activate selected navigation item */

    const activeItem = document.querySelector(
        `[data-section="${sectionId}"]`
    );

    if (activeItem) {
        activeItem.classList.add("active");
    }


    /* Hide all sections */

    contentSections.forEach(section => {
        section.classList.remove("active-section");
    });


    /* Show selected section */

    const selectedSection =
        document.getElementById(sectionId);

    if (selectedSection) {
        selectedSection.classList.add("active-section");
    }


    /* Update page title */

    const titles = {
        dashboard: "Dashboard",
        expenses: "Expenses",
        "add-expense": "Add Expense",
        reports: "Reports",
        profile: "Profile",
        settings: "Settings"
    };

    pageTitle.textContent =
        titles[sectionId] || "Dashboard";


    /* Close sidebar */

    closeSidebarMenu();
}

/* Navigation click events */

sidebarItems.forEach(item => {

    item.addEventListener("click", function () {

        /* Logout */

        if (this.id === "logoutBtn") {
            window.location.href = "index.html";
            return;
        }


        const sectionId =
            this.dataset.section;

        showSection(sectionId);

    });

});

   //QUICK NAVIGATION BUTTONS


document
    .querySelectorAll("[data-target]")
    .forEach(button => {

        button.addEventListener("click", function () {

            const target =
                this.dataset.target;

            showSection(target);

        });

    });
   //ADD EXPENSE


expenseForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        const description =
            descriptionInput.value.trim();

        const amount =
            Number(amountInput.value);

        const category =
            categoryInput.value;

        const date =
            dateInput.value;


        /* Validate */

        if (
            description === "" ||
            amount <= 0 ||
            category === "" ||
            date === ""
        ) {

            alert(
                "Please complete all expense fields."
            );

            return;
        }


        /* Create expense */

        const newExpense = {

            id: Date.now(),

            description: description,

            amount: amount,

            category: category,

            date: date

        };


        /* Add expense to array */

        expenses.unshift(newExpense);


        /* Save */

        saveExpenses();


        /* Clear form */

        expenseForm.reset();


        /* Refresh dashboard */

        updateDashboard();


        /* Return to dashboard */

        showSection("dashboard");

    }
);

   //SAVE EXPENSES


function saveExpenses() {

    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );

}
   //UPDATE DASHBOARD

function updateDashboard() {

    let total = 0;


    expenses.forEach(expense => {

        total += Number(expense.amount);

    });


    /* Total expenses */

    totalExpense.textContent =
        formatCurrency(total);


    /* Income is not being tracked yet */

    totalIncome.textContent =
        formatCurrency(0);


    /* Balance */

    balance.textContent =
        formatCurrency(0 - total);


    /* Reports */

    reportTotal.textContent =
        formatCurrency(total);


    /* Render lists */

    renderRecentTransactions();

    renderAllExpenses();

}

   //RECENT TRANSACTIONS


function renderRecentTransactions() {

    if (expenses.length === 0) {

        transactionList.innerHTML = `
            <div class="empty-state">

                <i class="fa-solid fa-receipt"></i>

                <p>No transactions yet</p>

                <small>
                    Add your first expense to get started.
                </small>

            </div>
        `;

        return;
    }

    const recentExpenses =
        expenses.slice(0, 5);


    transactionList.innerHTML =
        recentExpenses
            .map(expense => createExpenseHTML(expense))
            .join("");

}

   //ALL EXPENSES

function renderAllExpenses() {

    if (expenses.length === 0) {

        allExpenses.innerHTML = `
            <div class="empty-state">

                <i class="fa-solid fa-wallet"></i>

                <p>No expenses recorded</p>

                <small>
                    Your expenses will appear here.
                </small>

            </div>
        `;

        return;
    }


    allExpenses.innerHTML =
        expenses
            .map(expense => createExpenseHTML(expense))
            .join("");

}

   //EXPENSE HTML

function createExpenseHTML(expense) {

    return `
        <div class="transaction">

            <div class="transaction-icon expense">
                <i class="fa-solid fa-arrow-up"></i>
            </div>


            <div class="transaction-info">

                <h4>
                    ${escapeHTML(expense.description)}
                </h4>

                <p>
                    ${escapeHTML(expense.category)}
                    •
                    ${formatDate(expense.date)}
                </p>

            </div>


            <div class="transaction-amount">
                -${formatCurrency(expense.amount)}
            </div>


            <button
                class="delete-btn"
                data-delete="${expense.id}"
                aria-label="Delete expense"
            >
                <i class="fa-solid fa-trash"></i>
            </button>

        </div>
    `;
}

   //DELETE EXPENSE

document.addEventListener(
    "click",
    function (event) {

        const deleteButton =
            event.target.closest("[data-delete]");


        if (!deleteButton) {
            return;
        }


        const id =
            Number(deleteButton.dataset.delete);


        deleteExpense(id);

    }
);

function deleteExpense(id) {

    expenses = expenses.filter(
        expense => expense.id !== id
    );


    saveExpenses();

    updateDashboard();

}

   //BALANCE VISIBILITY
let balanceVisible = true;


balanceToggle.addEventListener(
    "click",
)